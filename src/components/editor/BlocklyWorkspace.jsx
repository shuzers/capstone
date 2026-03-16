import { useEffect, useRef, useCallback } from 'react';
import * as Blockly from 'blockly';
import { SolidityGenerator, toolboxConfig } from '../../blockly/index.js';
import { useEditorStore } from '../../stores/editorStore';

export default function BlocklyWorkspace({ workspaceRef }) {
    const divRef = useRef(null);
    const wsRef = useRef(null);
    const setSolidityCode = useEditorStore(s => s.setSolidityCode);

    const onWorkspaceChange = useCallback(() => {
        if (!wsRef.current) return;
        try {
            const code = SolidityGenerator.workspaceToCode(wsRef.current);
            setSolidityCode(code);
        } catch (e) {
            console.warn('Code gen error:', e);
        }
    }, [setSolidityCode]);

    useEffect(() => {
        if (!divRef.current || wsRef.current) return;

        const ws = Blockly.inject(divRef.current, {
            toolbox: toolboxConfig,
            scrollbars: true,
            trashcan: true,
            zoom: { controls: true, wheel: true, startScale: 0.9, maxScale: 2, minScale: 0.4, scaleSpeed: 1.1 },
            grid: { spacing: 24, length: 4, colour: 'rgba(0,0,0,0.06)', snap: true },
            theme: Blockly.Themes.Classic,
            renderer: 'zelos',
        });

        wsRef.current = ws;
        if (workspaceRef) workspaceRef.current = ws;

        ws.addChangeListener(onWorkspaceChange);

        return () => {
            ws.removeChangeListener(onWorkspaceChange);
            ws.dispose();
            wsRef.current = null;
        };
    }, []);

    return (
        <div
            ref={divRef}
            style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
        />
    );
}
