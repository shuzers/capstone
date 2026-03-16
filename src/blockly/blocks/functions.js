import * as Blockly from 'blockly';

export function registerFunctionBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_function',
            message0: '⚡ function %1 ( %2 )',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'myFunction' },
                { type: 'field_input', name: 'PARAMS', text: '' }
            ],
            message1: '%1 %2 %3  returns ( %4 )',
            args1: [
                { type: 'field_dropdown', name: 'VISIBILITY', options: [['public', 'public'], ['external', 'external'], ['internal', 'internal'], ['private', 'private']] },
                { type: 'field_dropdown', name: 'STATE', options: [['', ''], ['view', 'view'], ['pure', 'pure'], ['payable', 'payable']] },
                { type: 'field_dropdown', name: 'VIRTUAL', options: [['', ''], ['virtual', 'virtual'], ['override', 'override']] },
                { type: 'field_input', name: 'RETURNS', text: '' }
            ],
            message2: '%1',
            args2: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#66bb6a',
            tooltip: 'Function definition',
        },
        {
            type: 'sol_modifier',
            message0: '🔧 modifier %1 ( %2 )',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'myModifier' },
                { type: 'field_input', name: 'PARAMS', text: '' }
            ],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#66bb6a',
            tooltip: 'Function modifier',
        },
        {
            type: 'sol_return',
            message0: 'return %1',
            args0: [{ type: 'field_input', name: 'VALUE', text: 'value' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#66bb6a',
            tooltip: 'Return statement',
        },
        {
            type: 'sol_var_assign',
            message0: '%1 %2 %3 = %4',
            args0: [
                { type: 'field_dropdown', name: 'TYPE', options: [['uint256', 'uint256'], ['address', 'address'], ['bool', 'bool'], ['string memory', 'string memory'], ['bytes32', 'bytes32'], ['', '(none)']] },
                { type: 'field_dropdown', name: 'LOC', options: [['', ''], ['memory', 'memory'], ['storage', 'storage']] },
                { type: 'field_input', name: 'NAME', text: 'x' },
                { type: 'field_input', name: 'VALUE', text: '0' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#66bb6a',
            tooltip: 'Variable assignment',
        },
    ]);
}
