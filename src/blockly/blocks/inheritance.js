import * as Blockly from 'blockly';

export function registerInheritanceBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_interface',
            message0: '🔗 interface %1',
            args0: [{ type: 'field_input', name: 'NAME', text: 'IMyContract' }],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'MEMBERS' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#8e6e4b',
            tooltip: 'Interface definition',
        },
        {
            type: 'sol_abstract',
            message0: '⬜ abstract contract %1',
            args0: [{ type: 'field_input', name: 'NAME', text: 'MyAbstract' }],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'MEMBERS' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#8e6e4b',
            tooltip: 'Abstract contract',
        },
        {
            type: 'sol_is',
            message0: '↗️ contract %1 is %2',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'MyContract' },
                { type: 'field_input', name: 'PARENT', text: 'ParentContract' }
            ],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'MEMBERS' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#8e6e4b',
            tooltip: 'Contract inheritance',
        },
        {
            type: 'sol_import',
            message0: '📥 import "%1"',
            args0: [{ type: 'field_input', name: 'PATH', text: '@openzeppelin/contracts/token/ERC20/ERC20.sol' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#8e6e4b',
            tooltip: 'Import statement',
        },
    ]);
}
