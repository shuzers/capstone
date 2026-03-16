/**
 * Client-side Solidity analyser.
 * Ported verbatim from server.js analyseCode() — runs 100% in the browser.
 */

function parseParams(paramStr) {
  if (!paramStr || !paramStr.trim()) return [];
  return paramStr.split(',').map(p => {
    const parts = p.trim().split(/\s+/);
    return { type: parts[0] || 'uint256', name: parts[1] || '' };
  }).filter(p => p.type);
}

export function generateABI(code) {
  const abi = [];
  const funcRx = /function\s+(\w+)\s*\(([^)]*)\)\s*(public|external|internal|private)?\s*(view|pure|payable)?\s*(?:returns\s*\(([^)]*)\))?/g;
  let m;
  while ((m = funcRx.exec(code)) !== null) {
    const [, name, params, visibility, mutability, returns] = m;
    if (visibility === 'internal' || visibility === 'private') continue;
    abi.push({ type: 'function', name, inputs: parseParams(params), outputs: returns ? parseParams(returns) : [], stateMutability: mutability || 'nonpayable' });
  }
  const eventRx = /event\s+(\w+)\s*\(([^)]*)\)/g;
  while ((m = eventRx.exec(code)) !== null) {
    const [, name, params] = m;
    abi.push({ type: 'event', name, inputs: parseParams(params), anonymous: false });
  }
  const ctorMatch = code.match(/constructor\s*\(([^)]*)\)\s*(public|internal)?\s*(payable)?/);
  if (ctorMatch) {
    abi.push({ type: 'constructor', inputs: parseParams(ctorMatch[1]), stateMutability: ctorMatch[3] ? 'payable' : 'nonpayable' });
  }
  return abi;
}

export function analyseCode(code) {
  const lines   = code.split('\n');
  const errors  = [];
  const warnings = [];
  const lineAnnotations = [];

  // 1. Structural checks
  if (!code.includes('pragma solidity')) {
    errors.push({ code: 'E001', message: 'Missing pragma solidity directive', line: 1 });
  }
  if (!code.match(/contract\s+\w+/)) {
    errors.push({ code: 'E002', message: 'No contract definition found', line: 1 });
  }

  // Brace matching
  let depth = 0;
  for (let i = 0; i < lines.length; i++) {
    for (const ch of lines[i]) {
      if (ch === '{') depth++;
      if (ch === '}') depth--;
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

  // Semicolon check
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('*')) return;
    const isStatement = /^\s*(return|emit|require|assert|revert|[a-zA-Z_][a-zA-Z0-9_.[\]]*\s*[=+\-*/|&^%]=)/.test(trimmed);
    if (isStatement && !trimmed.endsWith(';') && !trimmed.endsWith('{') && !trimmed.endsWith('}') && !trimmed.endsWith(',')) {
      warnings.push({ code: 'W001', message: 'Possible missing semicolon', line: idx + 1 });
    }
  });

  // 2. Security analysis
  const security = [];

  lines.forEach((line, idx) => {
    if (line.includes('tx.origin')) {
      errors.push({ code: 'S001', message: '`tx.origin` is vulnerable to phishing — use `msg.sender`', line: idx + 1 });
      security.push({ status: 'fail', message: 'tx.origin usage detected', line: idx + 1 });
      lineAnnotations.push({ line: idx + 1, type: 'error', message: '⚠ tx.origin is dangerous here' });
    }
    if (line.includes('selfdestruct')) {
      warnings.push({ code: 'S002', message: '`selfdestruct` is deprecated in newer Solidity versions', line: idx + 1 });
      security.push({ status: 'warning', message: 'selfdestruct usage', line: idx + 1 });
      lineAnnotations.push({ line: idx + 1, type: 'warning', message: '⚠ selfdestruct is deprecated' });
    }
    if (line.includes('delegatecall')) {
      warnings.push({ code: 'S003', message: '`delegatecall` can be dangerous if target is untrusted', line: idx + 1 });
      lineAnnotations.push({ line: idx + 1, type: 'warning', message: '⚠ Verify delegatecall target' });
    }
  });

  let hasExternalCall = false;
  lines.forEach((line, idx) => {
    if (line.match(/\.\s*(call|send|transfer)\s*\(/)) {
      hasExternalCall = true;
      lineAnnotations.push({ line: idx + 1, type: 'info', message: 'ℹ External call — ensure state updated first (CEI pattern)' });
    }
  });

  security.push({ status: code.includes('require') ? 'pass' : 'warning', message: 'Input validation (require statements)' });
  security.push({ status: code.includes('msg.sender') ? 'pass' : 'warning', message: 'Access control checks' });
  security.push({ status: !code.includes('tx.origin') ? 'pass' : 'fail', message: 'No tx.origin usage' });
  security.push({ status: !code.includes('selfdestruct') ? 'pass' : 'warning', message: 'selfdestruct not used' });
  security.push({ status: code.includes('ReentrancyGuard') ? 'pass' : hasExternalCall ? 'warning' : 'info', message: 'Reentrancy protection' });
  security.push({ status: !code.includes('assembly') ? 'pass' : 'warning', message: 'Inline assembly usage' });

  // 3. Gas hints
  const gasHints = [];
  if (code.includes('string') && !code.includes('bytes')) gasHints.push('Consider `bytes` instead of `string` for fixed-length data (lower gas)');
  if ((code.match(/mapping/g) || []).length > 3) gasHints.push('Multiple mappings — consider consolidating into a struct');
  if (code.includes('for (')) gasHints.push('Loops can be expensive — ensure bounds are constrained');
  if (code.includes('storage') && code.match(/function\s+\w+\([^)]*\)\s+(public|external)/)) gasHints.push('Reading `storage` inside loops is costly — cache in `memory`');

  // 4. Metadata
  const contractNames    = [...code.matchAll(/contract\s+(\w+)/g)].map(m => m[1]);
  const functionNames    = [...code.matchAll(/function\s+(\w+)/g)].map(m => m[1]);
  const eventNames       = [...code.matchAll(/event\s+(\w+)/g)].map(m => m[1]);
  const stateVarCount    = (code.match(/^\s*(uint|int|address|bool|string|bytes|mapping)\s+/gm) || []).length;
  const pragmaMatch      = code.match(/pragma solidity\s+([\^~>=<\d. ]+);/);
  const solidityVersion  = pragmaMatch ? pragmaMatch[1].trim() : 'unknown';
  const complexity       = functionNames.length +
    (code.match(/if\s*\(/g) || []).length +
    (code.match(/for\s*\(/g) || []).length +
    (code.match(/while\s*\(/g) || []).length;

  return {
    success: errors.length === 0,
    errors,
    warnings,
    security,
    gasHints,
    lineAnnotations,
    metadata: {
      solidityVersion, contractNames, functionNames, eventNames,
      stateVariables: stateVarCount,
      totalLines: lines.length,
      totalChars: code.length,
      cyclomaticComplexity: complexity,
      abi: generateABI(code)
    }
  };
}
