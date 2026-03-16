import { Link } from 'react-router-dom';

const TIERS = [
    {
        name: 'Free',
        price: '$0',
        per: 'forever',
        desc: 'Perfect for learning and prototyping.',
        cta: 'Start building',
        ctaTo: '/editor',
        highlighted: false,
        features: [
            '✅ All 30+ block types',
            '✅ 6 smart contract templates',
            '✅ Live Solidity generation',
            '✅ Client-side security scanner',
            '✅ Export .sol files',
            '✅ Up to 3 locally saved projects',
            '❌ Cloud sync',
            '❌ Deploy to Remix',
            '❌ Team collaboration',
        ],
    },
    {
        name: 'Pro',
        price: '$9',
        per: 'per month',
        desc: 'For serious developers building production contracts.',
        cta: 'Get Pro',
        ctaTo: '/signup',
        highlighted: true,
        features: [
            '✅ Everything in Free',
            '✅ Unlimited projects (cloud saved)',
            '✅ One-click deploy to Remix',
            '✅ Advanced ABI explorer',
            '✅ Gas estimation per block',
            '✅ Priority support',
            '❌ Team collaboration',
        ],
    },
    {
        name: 'Team',
        price: '$29',
        per: 'per month',
        desc: 'For teams building and auditing together.',
        cta: 'Contact us',
        ctaTo: '/signup',
        highlighted: false,
        features: [
            '✅ Everything in Pro',
            '✅ 5 team seats',
            '✅ Shared project library',
            '✅ Private custom templates',
            '✅ Audit trail & version history',
            '✅ Dedicated support',
        ],
    },
];

export default function Pricing() {
    return (
        <div className="pricing-root">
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
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/editor" className="btn btn-primary btn-sm">Open Editor</Link></li>
                </ul>
            </nav>

            <div className="container" style={{ paddingTop: 64, paddingBottom: 80 }}>
                <div className="text-center" style={{ marginBottom: 56 }}>
                    <span className="badge badge-blue" style={{ marginBottom: 14 }}>Simple pricing</span>
                    <h2>Choose your plan</h2>
                    <p style={{ color: 'var(--text-medium)', marginTop: 10, fontSize: 16 }}>
                        Start free. Upgrade when you're ready. No credit card required.
                    </p>
                </div>

                <div className="tier-grid">
                    {TIERS.map((t, i) => (
                        <div key={i} className={`tier-card card ${t.highlighted ? 'tier-highlight' : ''}`}>
                            {t.highlighted && <div className="tier-badge">Most popular</div>}
                            <div className="tier-name">{t.name}</div>
                            <div className="tier-price">
                                <span className="tier-amount">{t.price}</span>
                                <span className="tier-per">/{t.per}</span>
                            </div>
                            <p className="tier-desc">{t.desc}</p>
                            <Link
                                to={t.ctaTo}
                                className={`btn btn-lg ${t.highlighted ? 'btn-gradient' : 'btn-outline'}`}
                                style={{ width: '100%', justifyContent: 'center', marginBottom: 24 }}
                            >
                                {t.cta}
                            </Link>
                            <ul className="tier-features">
                                {t.features.map((f, j) => (
                                    <li key={j} className={f.startsWith('❌') ? 'dim' : ''}>{f}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .pricing-root { min-height: 100vh; background: var(--bg-main); }
        .tier-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; max-width: 960px; margin: 0 auto; }
        .tier-card { padding: 32px; position: relative; }
        .tier-highlight { border: 2px solid #667eea; box-shadow: 0 0 0 4px rgba(102,126,234,0.1); }
        .tier-badge { position:absolute; top:-12px; left:50%; transform:translateX(-50%); background:linear-gradient(135deg,#667eea,#764ba2); color:white; padding:3px 14px; border-radius:var(--radius-full); font-size:12px; font-weight:600; }
        .tier-name { font-size:13px; font-weight:600; color:var(--text-medium); text-transform:uppercase; letter-spacing:.5px; margin-bottom:12px; }
        .tier-price { display:flex; align-items:baseline; gap:4px; margin-bottom:12px; }
        .tier-amount { font-size:40px; font-weight:800; color:var(--text-dark); }
        .tier-per { font-size:14px; color:var(--text-light); }
        .tier-desc { font-size:14px; color:var(--text-medium); margin-bottom:24px; }
        .tier-features { list-style:none; display:flex; flex-direction:column; gap:10px; }
        .tier-features li { font-size:14px; display:flex; gap:6px; }
        .tier-features li.dim { color:var(--text-light); }
      `}</style>
        </div>
    );
}
