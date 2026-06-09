import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; }

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('System error caught by boundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-danger/10 flex items-center justify-center mb-4">
            <span className="text-danger text-xl font-bold">!</span>
          </div>
          <h2 className="text-xl font-bold text-white mb-2 font-condensed tracking-wider">SYSTEM FAULT</h2>
          <p className="text-gray-400 text-sm max-w-sm mb-4">Data stream temporarily disrupted. Please reboot the link feed.</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-card border border-border text-accent hover:border-accent transition-colors duration-200 text-xs rounded-md font-mono"
          >
            REBOOT CORE FEED
          </button>
        </div>
      );
    }
    return this.children;
  }
}