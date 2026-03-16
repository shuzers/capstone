import { useEditorStore } from '../../stores/editorStore';
import Editor from '@monaco-editor/react';
import CompilerOutput from './CompilerOutput';
import SecurityPanel from './SecurityPanel';

const MONACO_OPTIONS = {
    minimap: { enabled: false },
    fontSize: 13,
    fontFamily: "'Fira Code', 'Consolas', monospace",
    fontLigatures: true,
    lineNumbers: 'on',
    scrollBeyondLastLine: false,
    wordWrap: 'on',
    theme: 'vs-dark',
    automaticLayout: true,
};

export default function CodePanel() {
    const { solidityCode, setSolidityCode } = useEditorStore();

    return (
        <div className="code-panel">
            {/* Header */}
            <div className="code-panel-header">
                <div className="code-panel-title">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                    </svg>
                    <span>MyToken.sol</span>
                </div>
                <button
                    className="btn btn-sm btn-ghost"
                    onClick={() => navigator.clipboard.writeText(solidityCode)}
                    title="Copy"
                >
                    📋
                </button>
            </div>

            {/* Monaco editor */}
            <div className="monaco-wrapper">
                <Editor
                    height="100%"
                    language="sol"
                    value={solidityCode || '// Add blocks to generate Solidity code\n// You can also edit directly here!'}
                    onChange={(v) => setSolidityCode(v || '')}
                    options={MONACO_OPTIONS}
                    theme="vs-dark"
                />
            </div>

            {/* Compiler output */}
            <div className="code-panel-bottom">
                <details className="output-details" open>
                    <summary className="output-summary-toggle">📊 Compilation Results</summary>
                    <CompilerOutput />
                </details>
                <details className="output-details">
                    <summary className="output-summary-toggle">🛡️ Security Analysis</summary>
                    <SecurityPanel />
                </details>
            </div>
        </div>
    );
}
