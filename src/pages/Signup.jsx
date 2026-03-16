import { Link } from 'react-router-dom';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '../lib/supabase';

export default function Signup() {
    return (
        <div className="auth-root">
            <div className="auth-card">
                <Link to="/" className="auth-logo">
                    <div className="nav-logo-icon" style={{ margin: '0 auto 8px' }}>
                        <svg viewBox="0 0 24 24" fill="white" width="18" height="18">
                            <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z" />
                        </svg>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 17, color: 'var(--text-dark)' }}>SolidityBlocks</div>
                </Link>
                <h3 style={{ textAlign: 'center', marginBottom: 24 }}>Create your account</h3>
                <Auth
                    supabaseClient={supabase}
                    appearance={{ theme: ThemeSupa }}
                    providers={['github', 'google']}
                    view="sign_up"
                    redirectTo={window.location.origin + '/dashboard'}
                />
                <p style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--text-medium)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Log in</Link>
                </p>
            </div>
            <style>{`
        .auth-root { min-height:100vh; display:flex; align-items:center; justify-content:center; background:var(--bg-main); padding:24px; }
        .auth-card { background:white; border-radius:var(--radius-lg); padding:40px; width:100%; max-width:420px; box-shadow:var(--shadow-lg); }
        .auth-logo { display:block; text-align:center; text-decoration:none; margin-bottom:24px; }
      `}</style>
        </div>
    );
}
