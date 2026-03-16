/**
 * ============================================================
 *   SOLIDITY BLOCKS PRO — BACKEND SERVER
 *   Pure Node.js (no external dependencies required)
 *   
 *   Endpoints:
 *     POST /api/compile          — Validate & analyse Solidity code
 *     POST /api/project/save     — Persist project to disk
 *     GET  /api/project/:id      — Load project from disk
 *     GET  /api/templates        — Return template library
 *     GET  /                     — Serve index.html frontend
 * ============================================================
 */

const http    = require('http');
const fs      = require('fs');
const path    = require('path');
const crypto  = require('crypto');

// ─── Config ────────────────────────────────────────────────────────────────
const PORT         = 3000;
const PROJECTS_DIR = path.join(__dirname, 'projects');
const FRONTEND     = path.join(__dirname, 'public', 'index.html');

// Make sure the projects folder exists
if (!fs.existsSync(PROJECTS_DIR)) fs.mkdirSync(PROJECTS_DIR, { recursive: true });
if (!fs.existsSync(path.join(__dirname, 'public'))) {
    fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });
}

// ─── Helpers ───────────────────────────────────────────────────────────────
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', () => {
            try { resolve(body ? JSON.parse(body) : {}); }
            catch (e) { reject(e); }
        });
        req.on('error', reject);
    });
}

function sendJSON(res, status, data) {
    const payload = JSON.stringify(data, null, 2);
    res.writeHead(status, {
        'Content-Type'  : 'application/json',
        'Access-Control-Allow-Origin'  : '*',
        'Access-Control-Allow-Headers' : 'Content-Type',
        'Access-Control-Allow-Methods' : 'GET, POST, OPTIONS',
        'Content-Length': Buffer.byteLength(payload)
    });
    res.end(payload);
}

function setCORSHeaders(res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
}

// ─── Solidity Validator ────────────────────────────────────────────────────
/**
 * A robust, rule-based Solidity code analyser.
 * Performs structural checks, security analysis, gas hinting and
 * generates a line-annotated analysis so the frontend can highlight
 * the exact code that corresponds to each block.
 */
function analyseCode(code) {
    const lines   = code.split('\n');
    const errors  = [];
    const warnings = [];
    const infos   = [];
    const lineAnnotations = [];   // [{line, type, message}] shown behind blocks

    // ── 1. Structural checks ──────────────────────────────────────────────
    if (!code.includes('pragma solidity')) {
        errors.push({ code: 'E001', message: 'Missing pragma solidity directive', line: 1 });
    }

    if (!code.match(/contract\s+\w+/)) {
        errors.push({ code: 'E002', message: 'No contract definition found', line: 1 });
    }

    // Brace matching
    let depth = 0, maxDepth = 0;
    for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        for (const ch of l) {
            if (ch === '{') { depth++; maxDepth = Math.max(maxDepth, depth); }
            if (ch === '}') { depth--; }
        }
        if (depth < 0) {
            errors.push({ code: 'E003', message: 'Unexpected closing brace', line: i + 1 });
            depth = 0;
        }
    }
    if (depth !== 0) {
        errors.push({ code: 'E004', message: `Unbalanced braces — ${depth > 0 ? 'missing' : 'extra'} closing brace(s)`, line: lines.length });
    }

    // Parenthesis matching
    const openP  = (code.match(/\(/g) || []).length;
    const closeP = (code.match(/\)/g) || []).length;
    if (openP !== closeP) {
        errors.push({ code: 'E005', message: `Unbalanced parentheses (${openP} open, ${closeP} close)`, line: 1 });
    }

    // Semicolon check inside functions
    lines.forEach((line, idx) => {
        const trimmed = line.trim();
        if (trimmed.length === 0 || trimmed.startsWith('//') || trimmed.startsWith('*')) return;
        const isStatement = /^\s*(return|emit|require|assert|revert|[a-zA-Z_][a-zA-Z0-9_.[\]]*\s*[=+\-*/|&^%]=)/.test(trimmed);
        if (isStatement && !trimmed.endsWith(';') && !trimmed.endsWith('{') && !trimmed.endsWith('}') && !trimmed.endsWith(',')) {
            warnings.push({ code: 'W001', message: `Possible missing semicolon`, line: idx + 1 });
        }
    });

    // ── 2. Security analysis ─────────────────────────────────────────────
    const security = [];

    // tx.origin usage
    lines.forEach((line, idx) => {
        if (line.includes('tx.origin')) {
            errors.push({ code: 'S001', message: '`tx.origin` is vulnerable to phishing — use `msg.sender`', line: idx + 1 });
            security.push({ status: 'fail', message: 'tx.origin usage detected', line: idx + 1 });
            lineAnnotations.push({ line: idx + 1, type: 'error', message: '⚠ tx.origin is dangerous here' });
        }
    });

    // selfdestruct
    lines.forEach((line, idx) => {
        if (line.includes('selfdestruct')) {
            warnings.push({ code: 'S002', message: '`selfdestruct` is deprecated in newer Solidity versions', line: idx + 1 });
            security.push({ status: 'warning', message: 'selfdestruct usage', line: idx + 1 });
            lineAnnotations.push({ line: idx + 1, type: 'warning', message: '⚠ selfdestruct is deprecated' });
        }
    });

    // delegatecall
    lines.forEach((line, idx) => {
        if (line.includes('delegatecall')) {
            warnings.push({ code: 'S003', message: '`delegatecall` can be dangerous if target is untrusted', line: idx + 1 });
            lineAnnotations.push({ line: idx + 1, type: 'warning', message: '⚠ Verify delegatecall target' });
        }
    });

    // Reentrancy: external call before state change
    let hasExternalCall = false;
    lines.forEach((line, idx) => {
        if (line.match(/\.\s*(call|send|transfer)\s*\(/)) {
            hasExternalCall = true;
            lineAnnotations.push({ line: idx + 1, type: 'info', message: 'ℹ External call — ensure state updated first (CEI pattern)' });
        }
    });

    security.push({
        status: code.includes('require') ? 'pass' : 'warning',
        message: 'Input validation (require statements)'
    });
    security.push({
        status: code.includes('msg.sender') ? 'pass' : 'warning',
        message: 'Access control checks'
    });
    security.push({
        status: !code.includes('tx.origin') ? 'pass' : 'fail',
        message: 'No tx.origin usage'
    });
    security.push({
        status: !code.includes('selfdestruct') ? 'pass' : 'warning',
        message: 'selfdestruct not used'
    });
    security.push({
        status: code.includes('ReentrancyGuard') ? 'pass' : hasExternalCall ? 'warning' : 'info',
        message: 'Reentrancy protection'
    });
    security.push({
        status: !code.includes('assembly') ? 'pass' : 'warning',
        message: 'Inline assembly usage'
    });

    // ── 3. Gas hints ──────────────────────────────────────────────────────
    const gasHints = [];

    if (code.includes('string') && !code.includes('bytes')) {
        gasHints.push('Consider using `bytes` instead of `string` for fixed-length data (lower gas)');
    }
    if ((code.match(/mapping/g) || []).length > 3) {
        gasHints.push('Multiple mappings detected — consider consolidating into a struct');
    }
    if (code.includes('for (')) {
        gasHints.push('Loops can be expensive — ensure loop bounds are constrained to avoid unbounded gas');
    }
    if (code.includes('storage') && code.match(/function\s+\w+\([^)]*\)\s+(public|external)/)) {
        gasHints.push('Reading `storage` inside loops is costly — cache in a `memory` variable');
    }

    // ── 4. Block-to-code mapping annotations ─────────────────────────────
    /**
     * For every significant block in the code (contract, function, state var,
     * event, modifier, require) we emit an annotation so the frontend can draw
     * a visual overlay that "shines through" behind its corresponding block widget.
     */
    const blockMappings = [];

    lines.forEach((line, idx) => {
        const t = line.trim();
        const lineNum = idx + 1;

        if (/^contract\s+/.test(t)) {
            blockMappings.push({ line: lineNum, blockType: 'contract',   label: t.replace('{', '').trim() });
        } else if (/^(function|receive|fallback)\s+/.test(t) || /^\s*(function|receive|fallback)\s+/.test(line)) {
            const match = t.match(/function\s+(\w+)/);
            blockMappings.push({ line: lineNum, blockType: 'function',   label: match ? match[1] : 'function' });
        } else if (/^(event)\s+/.test(t) || /^\s*event\s+/.test(line)) {
            const match = t.match(/event\s+(\w+)/);
            blockMappings.push({ line: lineNum, blockType: 'event',      label: match ? match[1] : 'event' });
        } else if (/^(modifier)\s+/.test(t) || /^\s*modifier\s+/.test(line)) {
            const match = t.match(/modifier\s+(\w+)/);
            blockMappings.push({ line: lineNum, blockType: 'modifier',   label: match ? match[1] : 'modifier' });
        } else if (/^\s*(uint|int|address|bool|string|bytes|mapping)\s+/.test(line)) {
            const match = t.match(/(\w+)\s+(?:public\s+|private\s+|internal\s+)?(\w+)/);
            blockMappings.push({ line: lineNum, blockType: 'state_var',  label: match ? match[2] : 'variable' });
        } else if (/^\s*require\s*\(/.test(line)) {
            blockMappings.push({ line: lineNum, blockType: 'require',    label: 'require' });
        } else if (/^\s*emit\s+/.test(line)) {
            const match = t.match(/emit\s+(\w+)/);
            blockMappings.push({ line: lineNum, blockType: 'emit',       label: match ? match[1] : 'emit' });
        } else if (/^\s*(if|for|while|do)\s*[({]?/.test(line) && !t.startsWith('//')) {
            blockMappings.push({ line: lineNum, blockType: 'control',    label: t.split(/\s+/)[0] });
        }
    });

    // ── 5. Metadata ───────────────────────────────────────────────────────
    const contractNames = [...code.matchAll(/contract\s+(\w+)/g)].map(m => m[1]);
    const functionNames = [...code.matchAll(/function\s+(\w+)/g)].map(m => m[1]);
    const eventNames    = [...code.matchAll(/event\s+(\w+)/g)].map(m => m[1]);
    const stateVarCount = (code.match(/^\s*(uint|int|address|bool|string|bytes|mapping)\s+/gm) || []).length;

    const pragmaMatch   = code.match(/pragma solidity\s+([\^~>=<\d. ]+);/);
    const solidityVersion = pragmaMatch ? pragmaMatch[1].trim() : 'unknown';

    const lineCount  = lines.length;
    const charCount  = code.length;
    const complexity = functionNames.length + (code.match(/if\s*\(/g) || []).length +
                       (code.match(/for\s*\(/g) || []).length + (code.match(/while\s*\(/g) || []).length;

    return {
        success       : errors.length === 0,
        errors,
        warnings,
        infos,
        security,
        gasHints,
        lineAnnotations,
        blockMappings,
        metadata: {
            solidityVersion,
            contractNames,
            functionNames,
            eventNames,
            stateVariables : stateVarCount,
            totalLines     : lineCount,
            totalChars     : charCount,
            cyclomaticComplexity: complexity,
            abi            : generateABI(code)
        }
    };
}

// ─── Minimal ABI generator ─────────────────────────────────────────────────
function generateABI(code) {
    const abi = [];

    // Functions
    const funcRx = /function\s+(\w+)\s*\(([^)]*)\)\s*(public|external|internal|private)?\s*(view|pure|payable)?\s*(?:returns\s*\(([^)]*)\))?/g;
    let m;
    while ((m = funcRx.exec(code)) !== null) {
        const [, name, params, visibility, mutability, returns] = m;
        if (visibility === 'internal' || visibility === 'private') continue;
        abi.push({
            type       : 'function',
            name,
            inputs     : parseParams(params),
            outputs    : returns ? parseParams(returns) : [],
            stateMutability: mutability || 'nonpayable'
        });
    }

    // Events
    const eventRx = /event\s+(\w+)\s*\(([^)]*)\)/g;
    while ((m = eventRx.exec(code)) !== null) {
        const [, name, params] = m;
        abi.push({ type: 'event', name, inputs: parseParams(params), anonymous: false });
    }

    // Constructor
    const ctorMatch = code.match(/constructor\s*\(([^)]*)\)\s*(public|internal)?\s*(payable)?/);
    if (ctorMatch) {
        abi.push({
            type  : 'constructor',
            inputs: parseParams(ctorMatch[1]),
            stateMutability: ctorMatch[3] ? 'payable' : 'nonpayable'
        });
    }

    return abi;
}

function parseParams(paramStr) {
    if (!paramStr || !paramStr.trim()) return [];
    return paramStr.split(',').map(p => {
        const parts = p.trim().split(/\s+/);
        return {
            type: parts[0] || 'uint256',
            name: parts[1] || ''
        };
    }).filter(p => p.type);
}

// ─── Templates library ────────────────────────────────────────────────────
const TEMPLATES = [
    {
        id: 'erc20',
        name: 'ERC20 Token',
        icon: '🪙',
        description: 'Standard fungible token with mint/burn',
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ERC20Token {
    string public name;
    string public symbol;
    uint8 public decimals = 18;
    uint256 public totalSupply;
    address public owner;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor(string memory _name, string memory _symbol, uint256 _initialSupply) {
        name = _name;
        symbol = _symbol;
        owner = msg.sender;
        _mint(msg.sender, _initialSupply * 10 ** decimals);
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    function transfer(address to, uint256 amount) public returns (bool) {
        require(balanceOf[msg.sender] >= amount, "Insufficient balance");
        balanceOf[msg.sender] -= amount;
        balanceOf[to] += amount;
        emit Transfer(msg.sender, to, amount);
        return true;
    }

    function approve(address spender, uint256 amount) public returns (bool) {
        allowance[msg.sender][spender] = amount;
        emit Approval(msg.sender, spender, amount);
        return true;
    }

    function transferFrom(address from, address to, uint256 amount) public returns (bool) {
        require(balanceOf[from] >= amount, "Insufficient balance");
        require(allowance[from][msg.sender] >= amount, "Insufficient allowance");
        allowance[from][msg.sender] -= amount;
        balanceOf[from] -= amount;
        balanceOf[to] += amount;
        emit Transfer(from, to, amount);
        return true;
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    function burn(uint256 amount) public {
        require(balanceOf[msg.sender] >= amount, "Insufficient balance");
        balanceOf[msg.sender] -= amount;
        totalSupply -= amount;
        emit Transfer(msg.sender, address(0), amount);
    }

    function _mint(address to, uint256 amount) internal {
        totalSupply += amount;
        balanceOf[to] += amount;
        emit Transfer(address(0), to, amount);
    }
}`
    },
    {
        id: 'erc721',
        name: 'ERC721 NFT',
        icon: '🎨',
        description: 'Non-fungible token standard',
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ERC721NFT {
    string public name;
    string public symbol;
    uint256 private _tokenIdCounter;
    address public owner;

    mapping(uint256 => address) public ownerOf;
    mapping(address => uint256) public balanceOf;
    mapping(uint256 => address) public getApproved;
    mapping(address => mapping(address => bool)) public isApprovedForAll;
    mapping(uint256 => string) private _tokenURIs;

    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);
    event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId);

    constructor(string memory _name, string memory _symbol) {
        name = _name;
        symbol = _symbol;
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    function mint(address to, string memory uri) public onlyOwner returns (uint256) {
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;
        ownerOf[tokenId] = to;
        balanceOf[to]++;
        _tokenURIs[tokenId] = uri;
        emit Transfer(address(0), to, tokenId);
        return tokenId;
    }

    function tokenURI(uint256 tokenId) public view returns (string memory) {
        require(ownerOf[tokenId] != address(0), "Token does not exist");
        return _tokenURIs[tokenId];
    }

    function transferFrom(address from, address to, uint256 tokenId) public {
        require(ownerOf[tokenId] == from, "Not token owner");
        require(msg.sender == from || getApproved[tokenId] == msg.sender || isApprovedForAll[from][msg.sender], "Not approved");
        ownerOf[tokenId] = to;
        balanceOf[from]--;
        balanceOf[to]++;
        emit Transfer(from, to, tokenId);
    }
}`
    },
    {
        id: 'multisig',
        name: 'MultiSig Wallet',
        icon: '👛',
        description: 'Multi-signature wallet requiring M of N approvals',
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MultiSigWallet {
    address[] public owners;
    uint256 public requiredConfirmations;

    struct Transaction {
        address to;
        uint256 value;
        bytes data;
        bool executed;
        uint256 confirmations;
    }

    Transaction[] public transactions;
    mapping(address => bool) public isOwner;
    mapping(uint256 => mapping(address => bool)) public confirmed;

    event Deposit(address indexed sender, uint256 amount);
    event TransactionSubmitted(uint256 indexed txId);
    event TransactionConfirmed(address indexed owner, uint256 indexed txId);
    event TransactionExecuted(uint256 indexed txId);

    constructor(address[] memory _owners, uint256 _required) {
        require(_owners.length > 0, "Owners required");
        require(_required <= _owners.length, "Invalid required count");
        for (uint256 i = 0; i < _owners.length; i++) {
            isOwner[_owners[i]] = true;
            owners.push(_owners[i]);
        }
        requiredConfirmations = _required;
    }

    receive() external payable {
        emit Deposit(msg.sender, msg.value);
    }

    modifier onlyOwner() {
        require(isOwner[msg.sender], "Not an owner");
        _;
    }

    function submitTransaction(address to, uint256 value, bytes memory data) public onlyOwner returns (uint256) {
        uint256 txId = transactions.length;
        transactions.push(Transaction({ to: to, value: value, data: data, executed: false, confirmations: 0 }));
        emit TransactionSubmitted(txId);
        return txId;
    }

    function confirmTransaction(uint256 txId) public onlyOwner {
        require(!confirmed[txId][msg.sender], "Already confirmed");
        confirmed[txId][msg.sender] = true;
        transactions[txId].confirmations++;
        emit TransactionConfirmed(msg.sender, txId);
    }

    function executeTransaction(uint256 txId) public onlyOwner {
        Transaction storage txn = transactions[txId];
        require(!txn.executed, "Already executed");
        require(txn.confirmations >= requiredConfirmations, "Not enough confirmations");
        txn.executed = true;
        (bool success, ) = txn.to.call{value: txn.value}(txn.data);
        require(success, "Transaction failed");
        emit TransactionExecuted(txId);
    }
}`
    },
    {
        id: 'voting',
        name: 'Voting System',
        icon: '🗳️',
        description: 'Decentralized on-chain voting contract',
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Voting {
    address public owner;
    bool public votingActive;

    struct Candidate {
        string name;
        uint256 voteCount;
    }

    Candidate[] public candidates;
    mapping(address => bool) public hasVoted;

    event VoteCast(address indexed voter, uint256 indexed candidateId);
    event VotingStarted();
    event VotingEnded();

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    modifier whenActive() {
        require(votingActive, "Voting is not active");
        _;
    }

    function addCandidate(string memory name) public onlyOwner {
        require(!votingActive, "Cannot add candidates during voting");
        candidates.push(Candidate({ name: name, voteCount: 0 }));
    }

    function startVoting() public onlyOwner {
        require(!votingActive, "Already active");
        votingActive = true;
        emit VotingStarted();
    }

    function endVoting() public onlyOwner {
        require(votingActive, "Not active");
        votingActive = false;
        emit VotingEnded();
    }

    function vote(uint256 candidateId) public whenActive {
        require(!hasVoted[msg.sender], "Already voted");
        require(candidateId < candidates.length, "Invalid candidate");
        hasVoted[msg.sender] = true;
        candidates[candidateId].voteCount++;
        emit VoteCast(msg.sender, candidateId);
    }

    function getWinner() public view returns (string memory, uint256) {
        require(!votingActive, "Voting still active");
        uint256 maxVotes = 0;
        uint256 winnerId = 0;
        for (uint256 i = 0; i < candidates.length; i++) {
            if (candidates[i].voteCount > maxVotes) {
                maxVotes = candidates[i].voteCount;
                winnerId = i;
            }
        }
        return (candidates[winnerId].name, maxVotes);
    }
}`
    },
    {
        id: 'timelock',
        name: 'Timelock',
        icon: '⏰',
        description: 'Time-delayed transaction execution',
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Timelock {
    address public owner;
    uint256 public constant MINIMUM_DELAY = 1 days;
    uint256 public constant MAXIMUM_DELAY = 30 days;

    mapping(bytes32 => bool) public queuedTransactions;

    event TransactionQueued(bytes32 indexed txHash, address indexed target, uint256 value, bytes data, uint256 eta);
    event TransactionExecuted(bytes32 indexed txHash, address indexed target, uint256 value, bytes data, uint256 eta);
    event TransactionCancelled(bytes32 indexed txHash);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    function queueTransaction(address target, uint256 value, bytes memory data, uint256 eta) public onlyOwner returns (bytes32) {
        require(eta >= block.timestamp + MINIMUM_DELAY, "ETA too soon");
        require(eta <= block.timestamp + MAXIMUM_DELAY, "ETA too far");
        bytes32 txHash = keccak256(abi.encode(target, value, data, eta));
        queuedTransactions[txHash] = true;
        emit TransactionQueued(txHash, target, value, data, eta);
        return txHash;
    }

    function executeTransaction(address target, uint256 value, bytes memory data, uint256 eta) public onlyOwner returns (bytes memory) {
        bytes32 txHash = keccak256(abi.encode(target, value, data, eta));
        require(queuedTransactions[txHash], "Not queued");
        require(block.timestamp >= eta, "Too early");
        require(block.timestamp <= eta + 14 days, "Transaction expired");
        queuedTransactions[txHash] = false;
        (bool success, bytes memory result) = target.call{value: value}(data);
        require(success, "Transaction failed");
        emit TransactionExecuted(txHash, target, value, data, eta);
        return result;
    }

    function cancelTransaction(address target, uint256 value, bytes memory data, uint256 eta) public onlyOwner {
        bytes32 txHash = keccak256(abi.encode(target, value, data, eta));
        require(queuedTransactions[txHash], "Not queued");
        queuedTransactions[txHash] = false;
        emit TransactionCancelled(txHash);
    }

    receive() external payable {}
}`
    },
    {
        id: 'crowdsale',
        name: 'Crowdsale',
        icon: '💰',
        description: 'Token sale with rate and cap management',
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Crowdsale {
    address public owner;
    address payable public wallet;
    uint256 public rate;
    uint256 public weiRaised;
    uint256 public cap;
    bool public isFinalized;

    mapping(address => uint256) public contributions;

    event TokensPurchased(address indexed buyer, uint256 weiAmount, uint256 tokenAmount);
    event Finalized();

    constructor(uint256 _rate, address payable _wallet, uint256 _cap) {
        require(_rate > 0, "Rate must be > 0");
        require(_wallet != address(0), "Invalid wallet");
        require(_cap > 0, "Cap must be > 0");
        owner = msg.sender;
        rate = _rate;
        wallet = _wallet;
        cap = _cap;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    receive() external payable {
        buyTokens(msg.sender);
    }

    function buyTokens(address beneficiary) public payable {
        require(!isFinalized, "Crowdsale finalized");
        require(beneficiary != address(0), "Invalid beneficiary");
        require(msg.value > 0, "Send ETH to buy tokens");
        require(weiRaised + msg.value <= cap, "Cap exceeded");

        uint256 tokens = msg.value * rate;
        weiRaised += msg.value;
        contributions[beneficiary] += msg.value;

        wallet.transfer(msg.value);
        emit TokensPurchased(beneficiary, msg.value, tokens);
    }

    function finalize() public onlyOwner {
        require(!isFinalized, "Already finalized");
        isFinalized = true;
        emit Finalized();
    }

    function capReached() public view returns (bool) {
        return weiRaised >= cap;
    }
}`
    }
];

// ─── Router ────────────────────────────────────────────────────────────────
async function router(req, res) {
    setCORSHeaders(res);

    // Pre-flight
    if (req.method === 'OPTIONS') {
        res.writeHead(204); res.end(); return;
    }

    const url    = req.url.split('?')[0];
    const method = req.method;

    // ── POST /api/compile ────────────────────────────────────────────────
    if (method === 'POST' && url === '/api/compile') {
        try {
            const body   = await parseBody(req);
            const code   = body.code || '';
            const result = analyseCode(code);
            return sendJSON(res, 200, result);
        } catch (e) {
            return sendJSON(res, 400, { success: false, errors: [{ message: e.message }] });
        }
    }

    // ── POST /api/project/save ───────────────────────────────────────────
    if (method === 'POST' && url === '/api/project/save') {
        try {
            const body      = await parseBody(req);
            const projectId = body.id || crypto.randomBytes(6).toString('hex');
            const filePath  = path.join(PROJECTS_DIR, `${projectId}.json`);
            const payload   = { ...body, id: projectId, savedAt: new Date().toISOString() };
            fs.writeFileSync(filePath, JSON.stringify(payload, null, 2));
            // Also update "latest"
            fs.writeFileSync(path.join(PROJECTS_DIR, 'latest.json'), JSON.stringify(payload, null, 2));
            return sendJSON(res, 200, { success: true, id: projectId, savedAt: payload.savedAt });
        } catch (e) {
            return sendJSON(res, 500, { success: false, error: e.message });
        }
    }

    // ── GET /api/project/:id ─────────────────────────────────────────────
    if (method === 'GET' && url.startsWith('/api/project/')) {
        const projectId = url.split('/api/project/')[1];
        const filePath  = path.join(PROJECTS_DIR, `${projectId}.json`);
        if (fs.existsSync(filePath)) {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            return sendJSON(res, 200, { success: true, ...data });
        } else {
            return sendJSON(res, 404, { success: false, error: 'Project not found' });
        }
    }

    // ── GET /api/templates ───────────────────────────────────────────────
    if (method === 'GET' && url === '/api/templates') {
        return sendJSON(res, 200, { success: true, templates: TEMPLATES });
    }

    // ── GET /api/health ──────────────────────────────────────────────────
    if (method === 'GET' && url === '/api/health') {
        return sendJSON(res, 200, {
            status  : 'ok',
            version : '1.0.0',
            uptime  : process.uptime(),
            time    : new Date().toISOString()
        });
    }

    // ── Static file serving ──────────────────────────────────────────────
    if (method === 'GET') {
        let filePath;
        if (url === '/' || url === '/index.html') {
            filePath = FRONTEND;
        } else {
            filePath = path.join(__dirname, 'public', url);
        }

        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext  = path.extname(filePath);
            const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
                           '.json': 'application/json', '.ico': 'image/x-icon' };
            const content = fs.readFileSync(filePath);
            res.writeHead(200, { 'Content-Type': mime[ext] || 'text/plain' });
            res.end(content);
            return;
        }
    }

    // 404
    sendJSON(res, 404, { error: 'Not found', path: url });
}

// ─── Start ─────────────────────────────────────────────────────────────────
const server = http.createServer(router);
server.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════╗
║       SOLIDITY BLOCKS PRO — BACKEND SERVER           ║
╠══════════════════════════════════════════════════════╣
║  URL      : http://localhost:${PORT}                    ║
║  Frontend : http://localhost:${PORT}/                   ║
║  Health   : http://localhost:${PORT}/api/health         ║
╠══════════════════════════════════════════════════════╣
║  ENDPOINTS:                                          ║
║  POST /api/compile        — Analyse Solidity code    ║
║  POST /api/project/save   — Save project to disk     ║
║  GET  /api/project/:id    — Load project from disk   ║
║  GET  /api/templates      — Smart contract templates ║
╚══════════════════════════════════════════════════════╝
`);
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Kill the process or change PORT.`);
    } else {
        console.error('Server error:', e);
    }
    process.exit(1);
});
