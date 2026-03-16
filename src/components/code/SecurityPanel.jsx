import { useEditorStore } from '../../stores/editorStore';

const STATUS_ICON = { pass: '✅', fail: '❌', warning: '⚠️', info: 'ℹ️' };

export default function SecurityPanel() {
    const compileResult = useEditorStore(s => s.compileResult);

    if (!compileResult) {
        return (
            <div className="security-empty">
                <span>🛡️ Security analysis appears after compilation</span>
            </div>
        );
    }

    const { security } = compileResult;

    return (
        <div className="security-panel-content">
            <div className="security-title">🛡️ Security Analysis</div>
            <div className="security-checks">
                {security.map((check, i) => (
                    <div key={i} className={`security-check sc-${check.status}`}>
                        <span className="sc-icon">{STATUS_ICON[check.status] || '•'}</span>
                        <span className="sc-msg">{check.message}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
