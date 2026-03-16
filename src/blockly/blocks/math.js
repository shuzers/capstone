import * as Blockly from 'blockly';

export function registerMathBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_math_op',
            message0: '➕ %1 = %2 %3 %4',
            args0: [
                { type: 'field_input', name: 'ASSIGN', text: 'result' },
                { type: 'field_input', name: 'LEFT', text: 'a' },
                { type: 'field_dropdown', name: 'OP', options: [['+', '+'], ['-', '-'], ['*', '*'], ['/', '/'], ['%', '%'], ['**', '**']] },
                { type: 'field_input', name: 'RIGHT', text: 'b' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#ff7b89',
            tooltip: 'Math operation with assignment',
        },
        {
            type: 'sol_unchecked',
            message0: '🔓 unchecked',
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#ff7b89',
            tooltip: 'Unchecked arithmetic block (gas saving)',
        },
        {
            type: 'sol_bitwise',
            message0: '🧮 %1 = %2 %3 %4',
            args0: [
                { type: 'field_input', name: 'ASSIGN', text: 'result' },
                { type: 'field_input', name: 'LEFT', text: 'a' },
                { type: 'field_dropdown', name: 'OP', options: [['&', '&'], ['|', '|'], ['^', '^'], ['<<', '<<'], ['>>', '>>'], ['~', '~']] },
                { type: 'field_input', name: 'RIGHT', text: 'b' }
            ],
            previousStatement: null,
            nextStatement: null,
            colour: '#ff7b89',
            tooltip: 'Bitwise operation',
        },
    ]);
}
