import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-white border border-[#E1E8F0] rounded-xl p-6 shadow-sm text-center">
            <h1 className="text-lg font-bold text-[#142239]">
              Geçici bir bağlantı hatası oluştu
            </h1>
            <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
              Oturum veya veri erişimi sırasında beklenmeyen bir sorunla karşılaşıldı. Sayfayı
              yenileyerek devam edebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#07182F] hover:bg-[#102846] rounded-lg transition-colors cursor-pointer"
            >
              Sayfayı Yenile
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
