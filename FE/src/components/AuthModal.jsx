import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal() {
  const {
    authOpen,
    authMode,
    closeAuth,
    toggleAuthMode,
    login,
    signup,
  } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!authOpen) return null;

  const isLogin = authMode === 'login';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Email and password are required.');
      return;
    }

    setSubmitting(true);
    try {
      const result = isLogin
        ? await login(email, password)
        : await signup(name, email, password);
      if (!result.ok) {
        setError(result.error);
      } else {
        setName('');
        setEmail('');
        setPassword('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) closeAuth();
  };

  return (
    <div className="modal-overlay open" onClick={handleOverlayClick}>
      <div className="modal">
        <button className="close" type="button" onClick={closeAuth}>
          &times;
        </button>
        <h2>{isLogin ? 'Log in' : 'Create account'}</h2>
        <p className="sub">
          {isLogin
            ? 'Welcome back. Access your dashboard and optimizer.'
            : 'Sign up to save routes and track fuel spending.'}
        </p>
        {error && <div className="auth-error" style={{ display: 'block' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="authName">Name</label>
              <input
                type="text"
                id="authName"
                placeholder="Your name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
          )}
          <div className="form-group">
            <label htmlFor="authEmail">Email</label>
            <input
              type="email"
              id="authEmail"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="authPassword">Password</label>
            <input
              type="password"
              id="authPassword"
              placeholder="••••••••"
              required
              minLength={4}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Please wait...' : isLogin ? 'Log in' : 'Sign up'}
          </button>
        </form>
        <div className="auth-toggle">
          <span>{isLogin ? "Don't have an account?" : 'Already have an account?'}</span>
          <button type="button" onClick={() => { setError(''); toggleAuthMode(); }}>
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </div>
      </div>
    </div>
  );
}
