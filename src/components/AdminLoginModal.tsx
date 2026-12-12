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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121010]/90"
      role="dialog"
      aria-modal="true"
      aria-label="Acceso privado"
    >
      <div className="fixed inset-0" onClick={() => setIsLoginModalOpen(false)} />

      <div className="relative z-10 w-full max-w-md bg-[#292626] border border-[#F5F1EB]/20 p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#F5F1EB]/15 pb-4">
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[#ED8738] font-medium block">
              Acceso restringido
            </span>
            <h3 className="font-display font-semibold text-xl text-[#F5F1EB]">
              Panel de administración
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsLoginModalOpen(false)}
            className="w-9 h-9 border border-[#F5F1EB]/20 text-[#F5F1EB]/75 hover:border-[#ED8738] hover:text-[#F5F1EB] flex items-center justify-center cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3.5 bg-[#C62F38]/20 border border-[#C62F38] text-[#F5F1EB] text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#C62F38] shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {success ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#ED8738] mx-auto" />
            <p className="font-medium text-[#F5F1EB] text-sm">Sesión validada. Abriendo panel...</p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-user" className="text-xs uppercase tracking-[0.08em] text-[#F5F1EB]/70 block">
                Usuario
              </label>
              <div className="relative">
                <input
                  id="admin-user"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Usuario"
                  className="w-full pl-10 pr-4 py-3 bg-[#121010] border border-[#F5F1EB]/20 text-[#F5F1EB] placeholder-[#F5F1EB]/30 text-base sm:text-sm focus:border-[#ED8738]"
                />
                <Shield className="w-4 h-4 text-[#F5F1EB]/45 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-pass" className="text-xs uppercase tracking-[0.08em] text-[#F5F1EB]/70 block">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="admin-pass"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-[#121010] border border-[#F5F1EB]/20 text-[#F5F1EB] placeholder-[#F5F1EB]/30 text-base sm:text-sm focus:border-[#ED8738]"
                />
                <Lock className="w-4 h-4 text-[#F5F1EB]/45 absolute left-3.5 top-3.5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-[#F5F1EB]/55 hover:text-[#F5F1EB] cursor-pointer"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? 'Verificando...' : 'Ingresar'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
