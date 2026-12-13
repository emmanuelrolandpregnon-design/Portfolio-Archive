import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { SetupScreen } from '../components/SetupScreen';

export function Login() {
  const { user, configured, login } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!configured) return <SetupScreen />;
  if (user) return <Navigate to="/" replace />;

  const handleLogin = async () => {
    setError('');
    setBusy(true);
    try {
      await login();
    } catch (e) {
      setError(e.message || 'Sign-in failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card glass">
        <h1>Portfolio Archive</h1>
        <p>Private vault · owner only</p>
        {error && <p className="login-error">{error}</p>}
        <Button onClick={handleLogin} disabled={busy}>
          {busy ? 'Signing in…' : 'Continue with Google'}
        </Button>
      </div>
    </div>
  );
}
