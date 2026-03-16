import * as Blockly from 'blockly';

export const SolidityGenerator = new Blockly.Generator('Solidity');

// Helper
const stmt = (block, name) => SolidityGenerator.statementToCode(block, name) || '';
const field = (block, name) => block.getFieldValue(name) || '';

// ── CONTRACT ────────────────────────────────────────────────
SolidityGenerator.forBlock['sol_contract'] = (block) => {
    const name = field(block, 'NAME');
    const license = field(block, 'LICENSE');
    const version = field(block, 'VERSION');
    const members = stmt(block, 'MEMBERS');
    return `// SPDX-License-Identifier: ${license}\npragma solidity ${version};\n\ncontract ${name} {\n${members}}\n`;
};

SolidityGenerator.forBlock['sol_constructor'] = (block) => {
    const params = field(block, 'PARAMS');
    const payable = field(block, 'PAYABLE');
    const body = stmt(block, 'BODY');
    const mods = ['public', payable].filter(Boolean).join(' ');
    return `    constructor(${params}) ${mods} {\n${body}    }\n\n`;
};

SolidityGenerator.forBlock['sol_receive'] = (block) => {
    const body = stmt(block, 'BODY');
    return `    receive() external payable {\n${body}    }\n\n`;
};

SolidityGenerator.forBlock['sol_fallback'] = (block) => {
    const body = stmt(block, 'BODY');
    return `    fallback() external payable {\n${body}    }\n\n`;
};

// ── VARIABLES ───────────────────────────────────────────────
SolidityGenerator.forBlock['sol_state_var'] = (block) => {
    const type = field(block, 'TYPE');
    const vis = field(block, 'VISIBILITY');
    const name = field(block, 'NAME');
    const value = field(block, 'VALUE');
    return `    ${type} ${vis} ${name}${value ? ` = ${value}` : ''};\n`;
};

SolidityGenerator.forBlock['sol_mapping'] = (block) => {
    const key = field(block, 'KEY');
    const val = field(block, 'VALUE');
    const vis = field(block, 'VISIBILITY');
    const name = field(block, 'NAME');
    return `    mapping(${key} => ${val}) ${vis} ${name};\n`;
};

SolidityGenerator.forBlock['sol_array'] = (block) => {
    const type = field(block, 'TYPE');
    const vis = field(block, 'VISIBILITY');
    const name = field(block, 'NAME');
    return `    ${type}[] ${vis} ${name};\n`;
};

SolidityGenerator.forBlock['sol_constant'] = (block) => {
    const type = field(block, 'TYPE');
    const name = field(block, 'NAME');
    const value = field(block, 'VALUE');
    return `    ${type} public constant ${name} = ${value};\n`;
};

// ── FUNCTIONS ───────────────────────────────────────────────
SolidityGenerator.forBlock['sol_function'] = (block) => {
    const name = field(block, 'NAME');
    const params = field(block, 'PARAMS');
    const vis = field(block, 'VISIBILITY');
    const state = field(block, 'STATE');
    const virtual = field(block, 'VIRTUAL');
    const returns = field(block, 'RETURNS');
    const body = stmt(block, 'BODY');
    const mods = [vis, state, virtual].filter(Boolean).join(' ');
    const ret = returns ? ` returns (${returns})` : '';
    return `    function ${name}(${params}) ${mods}${ret} {\n${body}    }\n\n`;
};

SolidityGenerator.forBlock['sol_modifier'] = (block) => {
    const name = field(block, 'NAME');
    const params = field(block, 'PARAMS');
    const body = stmt(block, 'BODY');
    return `    modifier ${name}(${params}) {\n${body}        _;\n    }\n\n`;
};

SolidityGenerator.forBlock['sol_return'] = (block) => {
    const value = field(block, 'VALUE');
    return `        return ${value};\n`;
};

SolidityGenerator.forBlock['sol_var_assign'] = (block) => {
    const type = field(block, 'TYPE');
    const loc = field(block, 'LOC');
    const name = field(block, 'NAME');
    const value = field(block, 'VALUE');
    const typeStr = [type, loc].filter(Boolean).join(' ');
    return `        ${typeStr ? typeStr + ' ' : ''}${name} = ${value};\n`;
};

// ── CONTROL FLOW ────────────────────────────────────────────
SolidityGenerator.forBlock['sol_if'] = (block) => {
    const cond = field(block, 'CONDITION');
    const then = stmt(block, 'THEN');
    const elseB = stmt(block, 'ELSE');
    let code = `        if (${cond}) {\n${then}        }`;
    if (elseB) code += ` else {\n${elseB}        }`;
    return code + '\n';
};

SolidityGenerator.forBlock['sol_for'] = (block) => {
    const init = field(block, 'INIT');
    const cond = field(block, 'COND');
    const incr = field(block, 'INCR');
    const body = stmt(block, 'BODY');
    return `        for (${init}; ${cond}; ${incr}) {\n${body}        }\n`;
};

SolidityGenerator.forBlock['sol_while'] = (block) => {
    const cond = field(block, 'COND');
    const body = stmt(block, 'BODY');
    return `        while (${cond}) {\n${body}        }\n`;
};

SolidityGenerator.forBlock['sol_do_while'] = (block) => {
    const cond = field(block, 'COND');
    const body = stmt(block, 'BODY');
    return `        do {\n${body}        } while (${cond});\n`;
};

SolidityGenerator.forBlock['sol_break'] = () => `        break;\n`;
SolidityGenerator.forBlock['sol_continue'] = () => `        continue;\n`;

// ── SECURITY ─────────────────────────────────────────────────
SolidityGenerator.forBlock['sol_require'] = (block) => {
    const cond = field(block, 'COND');
    const msg = field(block, 'MSG');
    return `        require(${cond}, "${msg}");\n`;
};

SolidityGenerator.forBlock['sol_only_owner'] = () =>
    `        require(msg.sender == owner, "Only owner can call this");\n`;

SolidityGenerator.forBlock['sol_assert'] = (block) => {
    const cond = field(block, 'COND');
    return `        assert(${cond});\n`;
};

SolidityGenerator.forBlock['sol_revert'] = (block) => {
    const msg = field(block, 'MSG');
    return `        revert("${msg}");\n`;
};

SolidityGenerator.forBlock['sol_send_ether'] = (block) => {
    const amount = field(block, 'AMOUNT');
    const recipient = field(block, 'RECIPIENT');
    const method = field(block, 'METHOD');
    if (method === 'transfer') return `        ${recipient}.transfer(${amount});\n`;
    if (method === 'send') return `        require(${recipient}.send(${amount}), "Transfer failed");\n`;
    return `        (bool success, ) = ${recipient}.call{value: ${amount}}("");\n        require(success, "Transfer failed");\n`;
};

SolidityGenerator.forBlock['sol_modifier_use'] = (block) => {
    const name = field(block, 'NAME');
    return `        // modifier: ${name}\n`;
};

// ── EVENTS ───────────────────────────────────────────────────
SolidityGenerator.forBlock['sol_event_def'] = (block) => {
    const name = field(block, 'NAME');
    const params = field(block, 'PARAMS');
    return `    event ${name}(${params});\n`;
};

SolidityGenerator.forBlock['sol_emit'] = (block) => {
    const name = field(block, 'NAME');
    const params = field(block, 'PARAMS');
    return `        emit ${name}(${params});\n`;
};

SolidityGenerator.forBlock['sol_custom_error'] = (block) => {
    const name = field(block, 'NAME');
    const params = field(block, 'PARAMS');
    return `    error ${name}(${params});\n`;
};

SolidityGenerator.forBlock['sol_revert_error'] = (block) => {
    const name = field(block, 'NAME');
    const params = field(block, 'PARAMS');
    return `        revert ${name}(${params});\n`;
};

// ── DATA STRUCTURES ──────────────────────────────────────────
SolidityGenerator.forBlock['sol_struct'] = (block) => {
    const name = field(block, 'NAME');
    const fields = stmt(block, 'FIELDS');
    return `    struct ${name} {\n${fields}    }\n\n`;
};

SolidityGenerator.forBlock['sol_struct_field'] = (block) => {
    const type = field(block, 'TYPE');
    const name = field(block, 'NAME');
    return `        ${type} ${name};\n`;
};

SolidityGenerator.forBlock['sol_enum'] = (block) => {
    const name = field(block, 'NAME');
    const values = field(block, 'VALUES');
    return `    enum ${name} { ${values} }\n`;
};

// ── MATH ─────────────────────────────────────────────────────
SolidityGenerator.forBlock['sol_math_op'] = (block) => {
    const assign = field(block, 'ASSIGN');
    const left = field(block, 'LEFT');
    const op = field(block, 'OP');
    const right = field(block, 'RIGHT');
    return `        ${assign} = ${left} ${op} ${right};\n`;
};

SolidityGenerator.forBlock['sol_unchecked'] = (block) => {
    const body = stmt(block, 'BODY');
    return `        unchecked {\n${body}        }\n`;
};

SolidityGenerator.forBlock['sol_bitwise'] = (block) => {
    const assign = field(block, 'ASSIGN');
    const left = field(block, 'LEFT');
    const op = field(block, 'OP');
    const right = field(block, 'RIGHT');
    return `        ${assign} = ${left} ${op} ${right};\n`;
};

// ── INHERITANCE ──────────────────────────────────────────────
SolidityGenerator.forBlock['sol_interface'] = (block) => {
    const name = field(block, 'NAME');
    const members = stmt(block, 'MEMBERS');
    return `interface ${name} {\n${members}}\n`;
};

SolidityGenerator.forBlock['sol_abstract'] = (block) => {
    const name = field(block, 'NAME');
    const members = stmt(block, 'MEMBERS');
    return `abstract contract ${name} {\n${members}}\n`;
};

SolidityGenerator.forBlock['sol_is'] = (block) => {
    const name = field(block, 'NAME');
    const parent = field(block, 'PARENT');
    const members = stmt(block, 'MEMBERS');
    return `contract ${name} is ${parent} {\n${members}}\n`;
};

SolidityGenerator.forBlock['sol_import'] = (block) => {
    const path = field(block, 'PATH');
    return `import "${path}";\n`;
};
