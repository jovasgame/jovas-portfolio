import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    try {
      localStorage.clear();
    } catch (e) {
      console.warn('Failed to clear storage:', e);
    }
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--ink)] p-6 text-[var(--paper)]">
          <div className="w-full max-w-md space-y-6 rounded-[20px] border border-[color:var(--line)] bg-[var(--ink-1)] p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(198,47,56,0.4)] bg-[rgba(198,47,56,0.12)] text-[#e06a70]">
              <AlertCircle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h2 className="display-3 text-[var(--paper)]">
                Ocurrió un inconveniente
              </h2>
              <p className="text-[13.5px] text-[var(--muted)]">
                Se detectó un error al cargar la aplicación. Puedes reiniciar el estado local y recargar.
              </p>
            </div>

            {this.state.error && (
              <div className="overflow-x-auto rounded-xl border border-[color:var(--line)] bg-[var(--ink-2)] p-3 text-left font-mono text-[11px] text-[#e06a70]">
                {this.state.error.message || 'Error desconocido'}
              </div>
            )}

            <button
              type="button"
              onClick={this.handleReset}
              className="btn btn-paper w-full"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Recargar aplicación</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
