import { useEditorStore } from '../stores/editorStore';
import { analyseCode } from '../engine/analyser';

export function useCompile() {
    const { solidityCode, setCompileResult, setIsCompiling, showToast } = useEditorStore();

    const compile = () => {
        if (!solidityCode.trim()) {
            showToast('Add some blocks first!', 'error');
            return;
        }
        setIsCompiling(true);
        // Run synchronously — pure JS, instant
        try {
            const result = analyseCode(solidityCode);
            setCompileResult(result);
            if (result.success) {
                showToast(`✅ Compiled! ${result.errors.length} errors, ${result.warnings.length} warnings`);
            } else {
                showToast(`❌ ${result.errors.length} error(s) found`, 'error');
            }
        } catch (e) {
            showToast('Compile failed: ' + e.message, 'error');
        } finally {
            setIsCompiling(false);
        }
    };

    return { compile };
}
