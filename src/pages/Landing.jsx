import { Link } from 'react-router-dom';

const FEATURES = [
    { icon: '🧱', title: 'Visual Block Editor', desc: 'Build Solidity contracts by snapping Blockly blocks together — no syntax to memorise.' },
    { icon: '⚡', title: 'Live Code Generation', desc: 'Every block change instantly generates clean, readable Solidity code in the editor.' },
    { icon: '🛡️', title: 'Security Scanner', desc: 'Real-time analysis catches reentrancy risks, tx.origin abuse, gas inefficiencies and more.' },
    { icon: '📄', title: '6+ Contract Templates', desc: 'Start from ERC-20, ERC-721, MultiSig, Voting, Timelock or Crowdsale templates.' },
    { icon: '🧮', title: '30+ Block Types', desc: 'State variables, mappings, functions, modifiers, events, control flow, math — everything you need.' },
    { icon: '💾', title: 'Instant Save', desc: 'Projects saved to localStorage. No account required for the free tier.' },
];

const TEMPLATES = [
    { icon: '🪙', name: 'ERC-20 Token', tag: 'DeFi' },
    { icon: '🎨', name: 'ERC-721 NFT', tag: 'NFT' },
    { icon: '👛', name: 'MultiSig Wallet', tag: 'Security' },
    { icon: '🗳️', name: 'Voting System', tag: 'Governance' },
    { icon: '⏰', name: 'Timelock', tag: 'DeFi' },
    { icon: '💰', name: 'Crowdsale', tag: 'Fundraising' },
];

export default function Landing() {
    return (
        <div className="landing">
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
                    <li><a href="#features">Features</a></li>
                    <li><a href="#templates">Templates</a></li>
                    <li><Link to="/pricing">Pricing</Link></li>
                    <li><Link to="/login" className="btn btn-outline btn-sm">Log in</Link></li>
                    <li><Link to="/signup" className="btn btn-gradient btn-sm">Get started free</Link></li>
                </ul>
            </nav>

            {/* Hero */}
            <section className="hero">
                <div className="hero-badge">
                    <span className="badge badge-blue">✨ Now with Blockly powered snap-blocks</span>
                </div>
                <h1>Build Smart Contracts<br /><span className="text-gradient">Without Writing Code</span></h1>
                <p className="hero-sub">
                    Drag. Drop. Deploy. SolidityBlocks turns Blockly's visual block editor into a<br />
                    full-featured Solidity IDE with live code gen, security analysis, and templates.
                </p>
                <div className="hero-actions">
                    <Link to="/editor" className="btn btn-gradient btn-lg">🚀 Open Editor — It's Free</Link>
                    <a href="#features" className="btn btn-outline btn-lg">See how it works</a>
                </div>
                <div className="hero-stats">
                    <div className="stat"><span className="stat-n">30+</span><span>Block types</span></div>
                    <div className="stat-div" />
                    <div className="stat"><span className="stat-n">6</span><span>Templates</span></div>
                    <div className="stat-div" />
                    <div className="stat"><span className="stat-n">100%</span><span>Client-side</span></div>
                    <div className="stat-div" />
                    <div className="stat"><span className="stat-n">0ms</span><span>Server latency</span></div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="features-section">
                <div className="container">
                    <h2 className="section-title">Everything you need to write great contracts</h2>
                    <p className="section-sub">A full Solidity development environment that runs entirely in your browser.</p>
                    <div className="features-grid">
                        {FEATURES.map((f, i) => (
                            <div key={i} className="feature-card card">
                                <div className="feature-icon">{f.icon}</div>
                                <h3>{f.title}</h3>
                                <p>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="how-section">
                <div className="container">
                    <h2 className="section-title">How it works</h2>
                    <div className="steps">
                        {[
                            { n: '1', title: 'Pick a template or start blank', desc: 'Choose from ERC-20, NFT, Voting and more, or drag your first Contract block.' },
                            { n: '2', title: 'Snap blocks together', desc: 'Functions nest inside contracts. Require checks snap inside functions. Blockly enforces the rules.' },
                            { n: '3', title: 'Compile & analyse', desc: 'One click runs the security scanner — reentrancy, tx.origin, gas hints, ABI — all client-side.' },
                            { n: '4', title: 'Export & deploy', desc: 'Download your .sol file and paste it straight into Remix, Hardhat, or Foundry.' },
                        ].map((s, i) => (
                            <div key={i} className="step">
                                <div className="step-n">{s.n}</div>
                                <div>
                                    <h3>{s.title}</h3>
                                    <p>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Templates showcase */}
            <section id="templates" className="templates-section">
                <div className="container">
                    <h2 className="section-title">Start from a battle-tested template</h2>
                    <div className="template-grid">
                        {TEMPLATES.map((t, i) => (
                            <Link to="/editor" key={i} className="template-card card">
                                <div className="template-icon">{t.icon}</div>
                                <div>
                                    <div className="template-name">{t.name}</div>
                                    <span className="badge badge-blue">{t.tag}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="cta-box">
                    <h2>Ready to build your first contract?</h2>
                    <p>No account required. No installs. Just open the editor and start building.</p>
                    <Link to="/editor" className="btn btn-gradient btn-lg">Open Editor Free →</Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-logo">
                    <div className="nav-logo-icon" style={{ width: 24, height: 24 }}>
                        <svg viewBox="0 0 24 24" fill="white" width="13" height="13">
                            <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z" />
                        </svg>
                    </div>
                    <span>SolidityBlocks</span>
                </div>
                <p>© 2026 SolidityBlocks. Built for the next generation of smart contract developers.</p>
            </footer>

            <style>{`
        .landing { background: #fafbff; }

        /* Hero */
        .hero { text-align: center; padding: 100px 24px 80px; max-width: 900px; margin: 0 auto; }
        .hero-badge { margin-bottom: 20px; }
        .hero-sub { font-size: 18px; color: var(--text-medium); margin: 20px 0 36px; line-height: 1.7; }
        .hero-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        .hero-stats { display: flex; align-items: center; gap: 24px; justify-content: center; margin-top: 48px; flex-wrap: wrap; }
        .stat { text-align: center; }
        .stat-n { display: block; font-size: 28px; font-weight: 800; background: linear-gradient(135deg,#667eea,#764ba2); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .stat span:last-child { font-size: 13px; color: var(--text-medium); }
        .stat-div { width: 1px; height: 40px; background: var(--border); }

        /* Sections */
        .features-section { padding: 80px 0; }
        .section-title { text-align: center; margin-bottom: 12px; }
        .section-sub { text-align: center; color: var(--text-medium); margin-bottom: 48px; font-size: 16px; }
        .features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
        .feature-card { padding: 28px; }
        .feature-icon { font-size: 32px; margin-bottom: 14px; }
        .feature-card h3 { margin-bottom: 8px; }
        .feature-card p { color: var(--text-medium); font-size: 14px; }

        /* How it works */
        .how-section { padding: 80px 0; background: white; }
        .steps { display: flex; flex-direction: column; gap: 32px; max-width: 660px; margin: 40px auto 0; }
        .step { display: flex; gap: 20px; align-items: flex-start; }
        .step-n { width: 36px; height: 36px; background: linear-gradient(135deg,#667eea,#764ba2); border-radius: 50%; display:flex; align-items:center; justify-content:center; color:white; font-weight:800; font-size:15px; flex-shrink:0; }
        .step h3 { margin-bottom: 4px; }
        .step p { color: var(--text-medium); font-size: 14px; }

        /* Templates */
        .templates-section { padding: 80px 0; }
        .template-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
        .template-card { padding: 20px; display: flex; gap: 12px; align-items: center; text-decoration: none; color: var(--text-dark); cursor: pointer; }
        .template-icon { font-size: 28px; }
        .template-name { font-weight: 600; font-size: 14px; margin-bottom: 6px; }

        /* CTA */
        .cta-section { padding: 80px 24px; text-align:center; }
        .cta-box { max-width: 560px; margin: 0 auto; padding: 56px 40px; background: linear-gradient(135deg, #667eea11, #764ba222); border: 1px solid #667eea33; border-radius: var(--radius-xl); }
        .cta-box h2 { margin-bottom: 12px; }
        .cta-box p { color: var(--text-medium); margin-bottom: 28px; }

        /* Footer */
        .footer { border-top: 1px solid var(--border); padding: 32px 24px; text-align: center; color: var(--text-light); font-size: 13px; }
        .footer-logo { display:flex; align-items:center; gap:8px; justify-content:center; font-weight:700; color:var(--text-dark); margin-bottom:8px; }
      `}</style>
        </div>
    );
}
