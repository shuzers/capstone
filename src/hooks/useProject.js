const STORAGE_KEY = 'sbp_projects';

export function useProject() {
    const getAll = () => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        } catch { return []; }
    };

    const save = (title, xml, code) => {
        const projects = getAll();
        const existing = projects.findIndex(p => p.title === title);
        const entry = {
            id: existing >= 0 ? projects[existing].id : crypto.randomUUID(),
            title,
            xml,
            code,
            savedAt: new Date().toISOString(),
        };
        if (existing >= 0) {
            projects[existing] = entry;
        } else {
            projects.unshift(entry);
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
        return entry.id;
    };

    const load = (id) => {
        return getAll().find(p => p.id === id) || null;
    };

    const remove = (id) => {
        const updated = getAll().filter(p => p.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    };

    return { getAll, save, load, remove };
}
