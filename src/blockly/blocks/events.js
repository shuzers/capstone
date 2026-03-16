import * as Blockly from 'blockly';

export function registerEventBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_event_def',
            message0: '📡 event %1 ( %2 )',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'MyEvent' },
                { type: 'field_input', name: 'PARAMS', text: 'address indexed user, uint256 amount' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#9c27b0',
            tooltip: 'Event definition',
        },
        {
            type: 'sol_emit',
            message0: '📢 emit %1 ( %2 )',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'MyEvent' },
                { type: 'field_input', name: 'PARAMS', text: 'msg.sender, amount' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#9c27b0',
            tooltip: 'Emit event',
        },
        {
            type: 'sol_custom_error',
            message0: '❌ error %1 ( %2 )',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'MyError' },
                { type: 'field_input', name: 'PARAMS', text: 'uint256 code' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#9c27b0',
            tooltip: 'Custom error definition',
        },
        {
            type: 'sol_revert_error',
            message0: '🚫 revert error %1 ( %2 )',
            args0: [
                { type: 'field_input', name: 'NAME', text: 'MyError' },
                { type: 'field_input', name: 'PARAMS', text: '' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#9c27b0',
            tooltip: 'Revert with custom error',
        },
    ]);
}
