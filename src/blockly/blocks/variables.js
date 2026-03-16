import * as Blockly from 'blockly';

export function registerVariableBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_state_var',
            message0: '💾 %1 %2 %3 %4',
            args0: [
                { type: 'field_dropdown', name: 'TYPE', options: [['uint256', 'uint256'], ['uint128', 'uint128'], ['int256', 'int256'], ['address', 'address'], ['bool', 'bool'], ['string', 'string'], ['bytes32', 'bytes32'], ['bytes', 'bytes']] },
                { type: 'field_dropdown', name: 'VISIBILITY', options: [['public', 'public'], ['private', 'private'], ['internal', 'internal']] },
                { type: 'field_input', name: 'NAME', text: 'myVar' },
                { type: 'field_input', name: 'VALUE', text: '' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#ffa726',
            tooltip: 'State variable declaration',
        },
        {
            type: 'sol_mapping',
            message0: '🗂️ mapping ( %1 → %2 ) %3 %4',
            args0: [
                { type: 'field_dropdown', name: 'KEY', options: [['address', 'address'], ['uint256', 'uint256'], ['bytes32', 'bytes32'], ['string', 'string']] },
                { type: 'field_dropdown', name: 'VALUE', options: [['uint256', 'uint256'], ['bool', 'bool'], ['address', 'address'], ['string', 'string'], ['bytes32', 'bytes32']] },
                { type: 'field_dropdown', name: 'VISIBILITY', options: [['public', 'public'], ['private', 'private'], ['internal', 'internal']] },
                { type: 'field_input', name: 'NAME', text: 'myMapping' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#ffa726',
            tooltip: 'Mapping declaration',
        },
        {
            type: 'sol_array',
            message0: '📚 %1 [] %2 %3',
            args0: [
                { type: 'field_dropdown', name: 'TYPE', options: [['uint256', 'uint256'], ['address', 'address'], ['bool', 'bool'], ['string', 'string'], ['bytes32', 'bytes32']] },
                { type: 'field_dropdown', name: 'VISIBILITY', options: [['public', 'public'], ['private', 'private'], ['internal', 'internal']] },
                { type: 'field_input', name: 'NAME', text: 'myArray' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#ffa726',
            tooltip: 'Dynamic array declaration',
        },
        {
            type: 'sol_constant',
            message0: '🔒 %1 constant %2 = %3',
            args0: [
                { type: 'field_dropdown', name: 'TYPE', options: [['uint256', 'uint256'], ['address', 'address'], ['bytes32', 'bytes32'], ['string', 'string']] },
                { type: 'field_input', name: 'NAME', text: 'MY_CONSTANT' },
                { type: 'field_input', name: 'VALUE', text: '0' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#ffa726',
            tooltip: 'Constant variable',
        },
    ]);
}
