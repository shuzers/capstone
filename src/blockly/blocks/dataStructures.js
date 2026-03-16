import * as Blockly from 'blockly';

export function registerDataStructureBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_struct',
            message0: '📦 struct %1',
            args0: [{ type: 'field_input', name: 'NAME', text: 'MyStruct' }],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'FIELDS' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#1abc9c',
            tooltip: 'Struct definition',
        },
        {
            type: 'sol_struct_field',
            message0: '📋 %1 %2',
            args0: [
                { type: 'field_dropdown', name: 'TYPE', options: [['uint256', 'uint256'], ['address', 'address'], ['bool', 'bool'], ['string', 'string'], ['bytes32', 'bytes32']] },
                { type: 'field_input', name: 'NAME', text: 'fieldName' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#1abc9c',
            tooltip: 'Struct field',
        },
        {
            type: 'sol_enum',
            message0: '🔢 enum %1 { %2 }',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'MyEnum' },
                { type: 'field_input', name: 'VALUES', text: 'Option1, Option2, Option3' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#1abc9c',
            tooltip: 'Enum definition',
        },
    ]);
}
