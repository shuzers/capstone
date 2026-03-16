import * as Blockly from 'blockly';

export function registerSecurityBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_require',
            message0: '✅ require ( %1 , "%2" )',
            args0: [
                { type: 'field_input', name: 'COND', text: 'condition' },
                { type: 'field_input', name: 'MSG', text: 'Condition failed' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#26c6da',
            tooltip: 'Require check',
        },
        {
            type: 'sol_only_owner',
            message0: '👑 only owner check',
            previousStatement: null,
            nextStatement: null,
            colour: '#26c6da',
            tooltip: 'Restrict to contract owner',
        },
        {
            type: 'sol_assert',
            message0: '⚠️ assert ( %1 )',
            args0: [{ type: 'field_input', name: 'COND', text: 'condition' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#26c6da',
            tooltip: 'Assert internal invariant',
        },
        {
            type: 'sol_revert',
            message0: '⛔ revert "%1"',
            args0: [{ type: 'field_input', name: 'MSG', text: 'Error occurred' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#26c6da',
            tooltip: 'Revert with message',
        },
        {
            type: 'sol_send_ether',
            message0: '💸 send %1 wei to %2 via %3',
            args0: [
                { type: 'field_input', name: 'AMOUNT', text: 'amount' },
                { type: 'field_input', name: 'RECIPIENT', text: 'payable(msg.sender)' },
                { type: 'field_dropdown', name: 'METHOD', options: [['transfer', 'transfer'], ['send', 'send'], ['call', 'call']] }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#26c6da',
            tooltip: 'Send ether',
        },
        {
            type: 'sol_modifier_use',
            message0: '🔧 use modifier %1',
            args0: [{ type: 'field_input', name: 'NAME', text: 'onlyOwner' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#26c6da',
            tooltip: 'Apply a modifier (placeholder in code)',
        },
    ]);
}
