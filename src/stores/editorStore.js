import { create } from 'zustand';

export const useEditorStore = create((set, get) => ({
    // Project
    projectTitle: 'MyToken.sol',
    projectId: null,

    // View
    viewMode: 'split',   // 'blocks' | 'split' | 'code'

    // Generated code
    solidityCode: '',

    // Compile results
    compileResult: null,
    isCompiling: false,

    // Toast
    toast: null,

    // Actions
    setProjectTitle: (title) => set({ projectTitle: title }),
    setViewMode: (mode) => set({ viewMode: mode }),
    setSolidityCode: (code) => set({ solidityCode: code }),
    setCompileResult: (result) => set({ compileResult: result }),
    setIsCompiling: (v) => set({ isCompiling: v }),

    showToast: (message, type = 'success') => {
        set({ toast: { message, type, id: Date.now() } });
        setTimeout(() => set({ toast: null }), 3000);
    },
}));
