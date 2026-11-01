import { Component } from 'react';
import { HiExclamationCircle, HiArrowPath } from 'react-icons/hi2';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F7FB] grid place-items-center p-6">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 max-w-md w-full text-center">
            <HiExclamationCircle size={48} className="text-[#F59E0B] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[#172033] mb-2">Something went wrong</h2>
            <p className="text-[#64748B] text-sm mb-6">
              An unexpected error occurred. Please try again or contact support.
            </p>
            <button
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 rounded-lg bg-[#173A9B] px-6 py-3 text-white font-medium hover:bg-[#173A9B]/90 transition-colors"
            >
              <HiArrowPath size={18} /> Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
