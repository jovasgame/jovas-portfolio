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
        <div className="min-h-screen bg-[#292626] text-[#F5F1EB] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#121010] p-8 border border-[#C62F38] space-y-6">
            <div className="w-12 h-12 bg-[#C62F38]/15 text-[#C62F38] border border-[#C62F38] flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h2 className="font-display font-semibold text-2xl text-[#F5F1EB]">
                Ocurrió un inconveniente
              </h2>
              <p className="text-sm text-[#F5F1EB]/70">
                Se detectó un error al cargar la aplicación. Puedes reiniciar el estado local y recargar.
              </p>
            </div>

            {this.state.error && (
              <div className="p-3 bg-[#292626] border border-[#F5F1EB]/15 text-left overflow-x-auto text-xs text-[#C62F38]">
                {this.state.error.message || 'Error desconocido'}
              </div>
            )}

            <button
              type="button"
              onClick={this.handleReset}
              className="w-full py-3.5 bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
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
