import { useState } from 'react';
import { useApp } from '../contexts/AppContext';

export default function Login() {
  const { login } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const ok = login(username.trim(), password);
      if (!ok) {
        setError('E-mail/usuário ou senha incorretos, ou acesso bloqueado.');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#820ad1' }}>
      <div className="flex-1 flex flex-col items-center justify-center" style={{ paddingTop: 64 }}>
        <div className="animate-pulse-subtle mb-6">
          <div className="flex items-center justify-center rounded-3xl"
            style={{ width: 96, height: 96, backgroundColor: 'rgba(255,255,255,0.15)' }}>
            <span style={{ fontSize: 42, fontWeight: 800, color: '#ffffff', fontFamily: 'Hanken Grotesk, sans-serif', letterSpacing: '-1px' }}>Nu</span>
          </div>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, lineHeight: '24px', marginBottom: 32 }}>
          Acesse sua conta
        </p>
      </div>

      <div className="rounded-t-3xl" style={{ backgroundColor: '#fcf9f8', padding: 28, paddingBottom: 40 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#1c1b1b', marginBottom: 24, lineHeight: '28px' }}>
          Entrar
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label style={{ fontSize: 12, fontWeight: 500, color: '#4d4354', marginBottom: 6, display: 'block' }}>
              E-mail ou usuário
            </label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Digite seu e-mail ou usuário"
              autoCapitalize="none"
              autoComplete="username"
              inputMode="email"
              className="w-full rounded-xl focus:outline-none transition-all"
              style={{
                backgroundColor: '#f0edec',
                border: '2px solid transparent',
                padding: '14px 16px',
                fontSize: 16,
                lineHeight: '24px',
                color: '#1c1b1b',
              }}
              onFocus={e => e.currentTarget.style.borderColor = '#820ad1'}
              onBlur={e => e.currentTarget.style.borderColor = 'transparent'}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 500, color: '#4d4354', marginBottom: 6, display: 'block' }}>
              Senha
            </label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Digite sua senha"
                autoComplete="current-password"
                className="w-full rounded-xl focus:outline-none transition-all"
                style={{
                  backgroundColor: '#f0edec',
                  border: '2px solid transparent',
                  padding: '14px 48px 14px 16px',
                  fontSize: 16,
                  lineHeight: '24px',
                  color: '#1c1b1b',
                }}
                onFocus={e => e.currentTarget.style.borderColor = '#820ad1'}
                onBlur={e => e.currentTarget.style.borderColor = 'transparent'}
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
                style={{ color: '#7f7386' }}
              >
                <span className="material-symbols-outlined">{showPw ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl flex items-center gap-2" style={{ backgroundColor: '#ffdad6', padding: '12px 14px' }}>
              <span className="material-symbols-outlined" style={{ color: '#ba1a1a', fontSize: 18 }}>error</span>
              <span style={{ fontSize: 14, color: '#93000a' }}>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !username || !password}
            className="w-full rounded-full flex items-center justify-center transition-all active:scale-95"
            style={{
              backgroundColor: '#6200a0',
              color: '#ffffff',
              height: 56,
              fontSize: 16,
              fontWeight: 600,
              marginTop: 8,
              opacity: (loading || !username || !password) ? 0.5 : 1,
            }}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Entrando...
              </div>
            ) : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}
