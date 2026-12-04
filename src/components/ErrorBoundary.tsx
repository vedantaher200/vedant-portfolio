import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio section render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container section" style={{ textAlign: 'center' }}>
          <div className="glass-card" style={{ padding: '2rem', maxWidth: '520px', marginInline: 'auto' }}>
            <h2>Unable to render this section</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Please refresh the page or inspect the console for details.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
