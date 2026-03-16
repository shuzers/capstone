import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Blockly from 'blockly';
import { useEditorStore } from '../../stores/editorStore';
import { useCompile } from '../../hooks/useCompile';
import { useProject } from '../../hooks/useProject';

export default function Toolbar({ workspaceRef }) {
    const { projectTitle, setProjectTitle, solidityCode, viewMode, setViewMode, isCompiling, showToast } = useEditorStore();
    const { compile } = useCompile();
    const { save } = useProject();
    const navigate = useNavigate();

    const handleSave = () => {
        if (!workspaceRef?.current) return;
        const xml = Blockly.Xml.domToText(Blockly.Xml.workspaceToDom(workspaceRef.current));
        save(projectTitle, xml, solidityCode);
        showToast('Project saved!');
    };

    const handleExport = () => {
        if (!solidityCode.trim()) { showToast('No code to export', 'error'); return; }
        const blob = new Blob([solidityCode], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = projectTitle.replace('.sol', '') + '.sol';
        a.click(); URL.revokeObjectURL(url);
        showToast('Exported .sol file!');
    };

    const VIEW_MODES = [
        { id: 'blocks', label: '⬛ Blocks' },
        { id: 'split', label: '⬛⬜ Split' },
        { id: 'code', label: '⬜ Code' },
    ];

    return (
        <div className="toolbar">
            {/* Logo */}
            <Link to="/" className="toolbar-logo">
                <div className="logo-icon">
                    <svg viewBox="0 0 24 24" fill="white" width="18" height="18">
                        <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z" />
                    </svg>
                </div>
                <span className="logo-name">SolidityBlocks</span>
            </Link>

            {/* Project title */}
            <input
                className="project-title-input"
                value={projectTitle}
                onChange={e => setProjectTitle(e.target.value)}
                spellCheck={false}
            />

            {/* View mode toggle */}
            <div className="view-toggle">
                {VIEW_MODES.map(m => (
                    <button
                        key={m.id}
                        className={`view-btn ${viewMode === m.id ? 'active' : ''}`}
                        onClick={() => setViewMode(m.id)}
                    >
                        {m.label}
                    </button>
                ))}
            </div>

            {/* Actions */}
            <div className="toolbar-actions">
                <button className="btn btn-outline btn-sm" onClick={handleSave}>💾 Save</button>
                <button
                    className="btn btn-sm"
                    style={{ background: '#66bb6a', color: 'white' }}
                    onClick={compile}
                    disabled={isCompiling}
                >
                    {isCompiling ? '⌛ Compiling...' : '✅ Compile'}
                </button>
                <button className="btn btn-primary btn-sm" onClick={handleExport}>⬆️ Export .sol</button>
            </div>
        </div>
    );
}
