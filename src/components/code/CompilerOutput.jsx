import { useEditorStore } from '../../stores/editorStore';

export default function CompilerOutput() {
    const compileResult = useEditorStore(s => s.compileResult);

    if (!compileResult) {
        return (
            <div className="output-empty">
                <span>🔬 Click <strong>Compile</strong> to analyse your contract</span>
            </div>
        );
    }

    const { errors, warnings, gasHints, metadata } = compileResult;

    return (
        <div className="compiler-output">
            {/* Summary bar */}
            <div className="output-summary">
                <span className={`out-badge ${errors.length ? 'err' : 'ok'}`}>
                    {errors.length ? `❌ ${errors.length} errors` : '✅ No errors'}
                </span>
                <span className="out-badge warn">{warnings.length} warnings</span>
                {metadata && (
                    <>
                        <span className="out-badge info">v{metadata.solidityVersion}</span>
                        <span className="out-badge info">{metadata.totalLines} lines</span>
                        <span className="out-badge info">complexity {metadata.cyclomaticComplexity}</span>
                    </>
                )}
            </div>

            {/* Errors */}
            {errors.map((e, i) => (
                <div key={i} className="out-item error">
                    <span className="out-code">{e.code}</span>
                    <span className="out-msg">{e.message}</span>
                    {e.line && <span className="out-line">L{e.line}</span>}
                </div>
            ))}

            {/* Warnings */}
            {warnings.map((w, i) => (
                <div key={i} className="out-item warning">
                    <span className="out-code">{w.code}</span>
                    <span className="out-msg">{w.message}</span>
                    {w.line && <span className="out-line">L{w.line}</span>}
                </div>
            ))}

            {/* Gas hints */}
            {gasHints?.length > 0 && (
                <div className="out-section">
                    <div className="out-section-title">⛽ Gas hints</div>
                    {gasHints.map((h, i) => (
                        <div key={i} className="out-item hint">{h}</div>
                    ))}
                </div>
            )}
        </div>
    );
}
