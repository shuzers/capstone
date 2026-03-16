import { useRef } from 'react';
import { useEditorStore } from '../stores/editorStore';
import BlocklyWorkspace from '../components/editor/BlocklyWorkspace';
import Toolbar from '../components/editor/Toolbar';
import CodePanel from '../components/code/CodePanel';
import Toast from '../components/ui/Toast';
import '../styles/editor.css';

export default function Editor() {
    const workspaceRef = useRef(null);
    const viewMode = useEditorStore(s => s.viewMode);

    return (
        <div className="editor-root">
            <Toolbar workspaceRef={workspaceRef} />

            <div className={`editor-body view-${viewMode}`}>
                {/* Blockly canvas */}
                <div className="blockly-pane">
                    <BlocklyWorkspace workspaceRef={workspaceRef} />
                </div>

                {/* Code panel */}
                <div className="code-pane">
                    <CodePanel />
                </div>
            </div>

            <Toast />
        </div>
    );
}
