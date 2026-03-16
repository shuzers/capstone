export const toolboxConfig = {
    kind: 'categoryToolbox',
    contents: [
        {
            kind: 'category',
            name: '📄 Contract',
            colour: '#4a9eff',
            contents: [
                { kind: 'block', type: 'sol_contract' },
                { kind: 'block', type: 'sol_constructor' },
                { kind: 'block', type: 'sol_receive' },
                { kind: 'block', type: 'sol_fallback' },
            ],
        },
        {
            kind: 'category',
            name: '💾 Variables',
            colour: '#ffa726',
            contents: [
                { kind: 'block', type: 'sol_state_var' },
                { kind: 'block', type: 'sol_mapping' },
                { kind: 'block', type: 'sol_array' },
                { kind: 'block', type: 'sol_constant' },
                { kind: 'block', type: 'sol_var_assign' },
            ],
        },
        {
            kind: 'category',
            name: '⚡ Functions',
            colour: '#66bb6a',
            contents: [
                { kind: 'block', type: 'sol_function' },
                { kind: 'block', type: 'sol_modifier' },
                { kind: 'block', type: 'sol_return' },
            ],
        },
        {
            kind: 'category',
            name: '🔀 Control',
            colour: '#ab47bc',
            contents: [
                { kind: 'block', type: 'sol_if' },
                { kind: 'block', type: 'sol_for' },
                { kind: 'block', type: 'sol_while' },
                { kind: 'block', type: 'sol_do_while' },
                { kind: 'block', type: 'sol_break' },
                { kind: 'block', type: 'sol_continue' },
            ],
        },
        {
            kind: 'category',
            name: '🛡️ Security',
            colour: '#26c6da',
            contents: [
                { kind: 'block', type: 'sol_require' },
                { kind: 'block', type: 'sol_only_owner' },
                { kind: 'block', type: 'sol_assert' },
                { kind: 'block', type: 'sol_revert' },
                { kind: 'block', type: 'sol_send_ether' },
                { kind: 'block', type: 'sol_modifier_use' },
            ],
        },
        {
            kind: 'category',
            name: '📡 Events',
            colour: '#9c27b0',
            contents: [
                { kind: 'block', type: 'sol_event_def' },
                { kind: 'block', type: 'sol_emit' },
                { kind: 'block', type: 'sol_custom_error' },
                { kind: 'block', type: 'sol_revert_error' },
            ],
        },
        {
            kind: 'category',
            name: '📊 Data',
            colour: '#1abc9c',
            contents: [
                { kind: 'block', type: 'sol_struct' },
                { kind: 'block', type: 'sol_struct_field' },
                { kind: 'block', type: 'sol_enum' },
            ],
        },
        {
            kind: 'category',
            name: '🧮 Math',
            colour: '#ff7b89',
            contents: [
                { kind: 'block', type: 'sol_math_op' },
                { kind: 'block', type: 'sol_unchecked' },
                { kind: 'block', type: 'sol_bitwise' },
            ],
        },
        {
            kind: 'category',
            name: '🔗 Inheritance',
            colour: '#8e6e4b',
            contents: [
                { kind: 'block', type: 'sol_interface' },
                { kind: 'block', type: 'sol_abstract' },
                { kind: 'block', type: 'sol_is' },
                { kind: 'block', type: 'sol_import' },
            ],
        },
    ],
};
