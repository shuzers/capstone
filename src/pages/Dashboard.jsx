import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProject } from '../hooks/useProject';

export default function Dashboard() {
    const { getAll, remove } = useProject();
    const [projects, setProjects] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setProjects(getAll());
    }, []);

    const handleDelete = (id, e) => {
        e.stopPropagation();
        if (!confirm('Delete this project?')) return;
        remove(id);
        setProjects(getAll());
    };

    const fmt = (iso) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return (
        <div className="dash-root">
            {/* Nav */}
            <nav className="nav">
                <Link to="/" className="nav-logo">
                    <div className="nav-logo-icon">
                        <svg viewBox="0 0 24 24" fill="white" width="18" height="18">
                            <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z" />
                        </svg>
                    </div>
                    SolidityBlocks
                </Link>
                <ul className="nav-links">
                    <li><Link to="/pricing">Pricing</Link></li>
                    <li><Link to="/editor" className="btn btn-primary btn-sm">+ New Project</Link></li>
                </ul>
            </nav>

            <div className="dash-content container">
                <div className="dash-header">
                    <div>
                        <h2>My Projects</h2>
                        <p style={{ color: 'var(--text-medium)', marginTop: 4 }}>
                            {projects.length} project{projects.length !== 1 ? 's' : ''} saved locally
                        </p>
                    </div>
                    <Link to="/editor" className="btn btn-gradient">+ New Project</Link>
                </div>

                {projects.length === 0 ? (
                    <div className="dash-empty">
                        <div className="dash-empty-icon">🧩</div>
                        <h3>No projects yet</h3>
                        <p>Open the editor, build something, and hit Save to see it here.</p>
                        <Link to="/editor" className="btn btn-gradient" style={{ marginTop: 20 }}>Open Editor →</Link>
                    </div>
                ) : (
                    <div className="project-grid">
                        {projects.map(p => (
                            <div
                                key={p.id}
                                className="project-card card"
                                onClick={() => navigate('/editor', { state: { project: p } })}
                            >
                                <div className="project-card-icon">📄</div>
                                <div className="project-card-body">
                                    <div className="project-card-title">{p.title}</div>
                                    <div className="project-card-meta">Saved {fmt(p.savedAt)}</div>
                                    <div className="project-card-lines">
                                        {(p.code || '').split('\n').length} lines
                                    </div>
                                </div>
                                <button
                                    className="project-delete btn btn-ghost btn-sm"
                                    onClick={(e) => handleDelete(p.id, e)}
                                    title="Delete"
                                >🗑️</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
        .dash-root { min-height: 100vh; background: var(--bg-main); }
        .dash-content { padding-top: 40px; padding-bottom: 60px; }
        .dash-header { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:32px; flex-wrap:wrap; gap:12px; }
        .dash-empty { text-align:center; padding:80px 20px; }
        .dash-empty-icon { font-size:56px; margin-bottom:16px; }
        .dash-empty h3 { margin-bottom:8px; }
        .dash-empty p { color:var(--text-medium); }
        .project-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px; }
        .project-card { padding:20px; display:flex; gap:14px; align-items:center; cursor:pointer; }
        .project-card-icon { font-size:32px; flex-shrink:0; }
        .project-card-body { flex:1; min-width:0; }
        .project-card-title { font-weight:600; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .project-card-meta { font-size:12px; color:var(--text-light); margin-top:3px; }
        .project-card-lines { font-size:11px; color:var(--text-light); margin-top:2px; }
        .project-delete { opacity:0; transition:opacity 0.15s; }
        .project-card:hover .project-delete { opacity:1; }
      `}</style>
        </div>
    );
}
