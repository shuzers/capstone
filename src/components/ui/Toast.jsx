import { useEditorStore } from '../../stores/editorStore';

export default function Toast() {
    const toast = useEditorStore(s => s.toast);
    if (!toast) return null;

    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const icon = icons[toast.type] || '✅';

    return (
        <div className="toast-container">
            <div className="toast" key={toast.id}>
                <span>{icon}</span>
                <span>{toast.message}</span>
            </div>
        </div>
    );
}
