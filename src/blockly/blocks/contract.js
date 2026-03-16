import * as Blockly from 'blockly';

export function registerContractBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_contract',
            message0: '📄 contract %1',
            args0: [{ type: 'field_input', name: 'NAME', text: 'MyContract' }],
            message1: 'license %1   version %2',
            args1: [
                { type: 'field_dropdown', name: 'LICENSE', options: [['MIT', 'MIT'], ['GPL-3.0', 'GPL-3.0'], ['Apache-2.0', 'Apache-2.0'], ['UNLICENSED', 'UNLICENSED']] },
                { type: 'field_dropdown', name: 'VERSION', options: [['^0.8.0', '^0.8.0'], ['^0.8.7', '^0.8.7'], ['^0.8.13', '^0.8.13'], ['^0.8.18', '^0.8.18'], ['^0.8.20', '^0.8.20']] }
            ],
            message2: '%1',
            args2: [{ type: 'input_statement', name: 'MEMBERS' }],
            colour: '#4a9eff',
            tooltip: 'Define a new smart contract',
            helpUrl: '',
        },
        {
            type: 'sol_constructor',
            message0: '🏗️ constructor ( %1 ) %2',
            args0: [
                { type: 'field_input', name: 'PARAMS', text: '' },
                { type: 'field_dropdown', name: 'PAYABLE', options: [['', ''], ['payable', 'payable']] }
            ],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#4a9eff',
            tooltip: 'Contract constructor',
        },
        {
            type: 'sol_receive',
            message0: '💰 receive ether',
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#4a9eff',
            tooltip: 'Receive ether hook',
        },
        {
            type: 'sol_fallback',
            message0: '🔄 fallback',
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#4a9eff',
            tooltip: 'Fallback function',
        },
    ]);
}
