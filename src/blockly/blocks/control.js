import * as Blockly from 'blockly';

export function registerControlBlocks() {
    Blockly.defineBlocksWithJsonArray([
        {
            type: 'sol_if',
            message0: '🔀 if ( %1 )',
            args0: [{ type: 'field_input', name: 'CONDITION', text: 'x > 0' }],
            message1: 'then %1',
            args1: [{ type: 'input_statement', name: 'THEN' }],
            message2: 'else %1',
            args2: [{ type: 'input_statement', name: 'ELSE' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#ab47bc',
            tooltip: 'If/else condition',
        },
        {
            type: 'sol_for',
            message0: '🔁 for ( %1 ; %2 ; %3 )',
            args0: [
                { type: 'field_input', name: 'INIT', text: 'uint256 i = 0' },
                { type: 'field_input', name: 'COND', text: 'i < 10' },
                { type: 'field_input', name: 'INCR', text: 'i++' }
            ],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#ab47bc',
            tooltip: 'For loop',
        },
        {
            type: 'sol_while',
            message0: '🔄 while ( %1 )',
            args0: [{ type: 'field_input', name: 'COND', text: 'condition' }],
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#ab47bc',
            tooltip: 'While loop',
        },
        {
            type: 'sol_do_while',
            message0: '↩️ do',
            message1: '%1',
            args1: [{ type: 'input_statement', name: 'BODY' }],
            message2: 'while ( %1 )',
            args2: [{ type: 'field_input', name: 'COND', text: 'condition' }],
            previousStatement: null,
            nextStatement: null,
            colour: '#ab47bc',
            tooltip: 'Do-while loop',
        },
        {
            type: 'sol_break',
            message0: '⏹ break',
            previousStatement: null,
            nextStatement: null,
            colour: '#ab47bc',
            tooltip: 'Break out of loop',
        },
        {
            type: 'sol_continue',
            message0: '⏭ continue',
            previousStatement: null,
            nextStatement: null,
            colour: '#ab47bc',
            tooltip: 'Continue to next iteration',
        },
    ]);
}
