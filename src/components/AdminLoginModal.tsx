import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Shield, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface AdminLoginModalProps {
  onSuccessOpenDashboard?: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ onSuccessOpenDashboard }) => {
  const { isLoginModalOpen, setIsLoginModalOpen, loginAdmin } = usePortfolio();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');
    setIsSubmitting(true);

    const isAuthorized = await loginAdmin(username.trim(), password);
    setIsSubmitting(false);

    if (isAuthorized) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setPassword('');
        setIsLoginModalOpen(false);
        onSuccessOpenDashboard?.();
      }, 650);
    } else {
      setErrorMsg('Credenciales inválidas. Verifica usuario y contraseña.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[97] flex items-center justify-center bg-[rgba(8,9,10,0.9)] p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Acceso privado"
    >
      <div className="fixed inset-0" onClick={() => setIsLoginModalOpen(false)} />

      <div className="relative z-10 w-full max-w-md rounded-[20px] border border-[color:var(--line)] bg-[var(--ink-1)] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[color:var(--line)] pb-5">
          <div>
            <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[var(--brand)]">
              Acceso restringido
            </span>
            <h3 className="display-3 mt-1.5 text-[var(--paper)]">Panel de administración</h3>
          </div>
          <button
            type="button"
            onClick={() => setIsLoginModalOpen(false)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--muted)] transition-colors hover:border-[rgba(233,230,223,0.3)] hover:text-[var(--paper)]"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {errorMsg && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-[rgba(198,47,56,0.45)] bg-[rgba(198,47,56,0.12)] p-3.5 text-[12.5px] text-[var(--paper)]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#e06a70]" />
            <span>{errorMsg}</span>
          </div>
        )}

        {success ? (
          <div className="space-y-3 py-10 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[var(--brand)]" />
            <p className="text-[13px] text-[var(--paper)]">Sesión validada. Abriendo panel…</p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="admin-user"
                className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]"
              >
                Usuario
              </label>
              <div className="relative mt-2">
                <input
                  id="admin-user"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Usuario"
                  className="w-full rounded-xl border border-[color:var(--line)] bg-[var(--ink-2)] py-3 pl-10 pr-4 text-[14px] text-[var(--paper)] outline-none transition-colors placeholder:text-[rgba(233,230,223,0.3)] focus:border-[var(--brand)]"
                />
                <Shield className="absolute left-3.5 top-3.5 h-4 w-4 text-[var(--muted)]" />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]"
              >
                Contraseña
              </label>
              <div className="relative mt-2">
                <input
                  id="admin-pass"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[color:var(--line)] bg-[var(--ink-2)] py-3 pl-10 pr-10 text-[14px] text-[var(--paper)] outline-none transition-colors placeholder:text-[rgba(233,230,223,0.3)] focus:border-[var(--brand)]"
                />
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-[var(--muted)]" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-paper w-full disabled:opacity-60"
            >
              {isSubmitting ? 'Verificando…' : 'Ingresar'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
