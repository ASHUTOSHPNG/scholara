'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Modal from './Modal';
import { signUpAction } from '@/app/actions';

export default function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function reset() {
    setName('');
    setEmail('');
    setPassword('');
    setError('');
    setBusy(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleLogin() {
    setError('');
    setBusy(true);
    const res = await signIn('credentials', { email, password, redirect: false });
    setBusy(false);
    if (res?.error) {
      setError('Incorrect email or password');
      return;
    }
    router.refresh();
    reset();
    onClose();
  }

  async function handleSignup() {
    setError('');
    setBusy(true);
    const res = await signUpAction(name, email, password);
    if (!res.ok) {
      setBusy(false);
      setError(res.error);
      return;
    }
    const signInRes = await signIn('credentials', { email, password, redirect: false });
    setBusy(false);
    if (signInRes?.error) {
      setError('Account created — please log in.');
      setTab('login');
      return;
    }
    router.refresh();
    reset();
    onClose();
  }

  return (
    <Modal id="loginModal" open={open} onClose={handleClose} size="sm" icon="◉" title={tab === 'login' ? 'Welcome Back' : 'Join Scholar'}>
      <div className="auth-tabs">
        <button className={`auth-tab${tab === 'login' ? ' active' : ''}`} onClick={() => { setTab('login'); setError(''); }}>
          Log In
        </button>
        <button className={`auth-tab${tab === 'signup' ? ' active' : ''}`} onClick={() => { setTab('signup'); setError(''); }}>
          Sign Up
        </button>
      </div>

      {error && (
        <div style={{ color: 'var(--error)', fontSize: '0.8125rem', marginBottom: '0.75rem' }}>{error}</div>
      )}

      {tab === 'login' ? (
        <div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" placeholder="you@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            />
          </div>
          <button className="btn-submit full" onClick={handleLogin} disabled={busy}>
            {busy ? 'Logging in…' : 'Log In →'}
          </button>
        </div>
      ) : (
        <div>
          <div className="form-group">
            <label className="form-label">Display Name</label>
            <input type="text" className="form-input" placeholder="e.g. Alex Chen" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" placeholder="you@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSignup()}
            />
          </div>
          <button className="btn-submit full" onClick={handleSignup} disabled={busy}>
            {busy ? 'Creating account…' : 'Create Account →'}
          </button>
        </div>
      )}
    </Modal>
  );
}
