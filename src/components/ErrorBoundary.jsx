import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '20px', color: '#ff3333', backgroundColor: '#1a1a1a', height: '100vh', overflow: 'auto', fontFamily: 'monospace', zIndex: 9999, position: 'relative' }}>
                    <h2 style={{ marginBottom: '10px' }}>Something went wrong</h2>
                    <div style={{ marginBottom: '20px', fontSize: '1.2em', fontWeight: 'bold' }}>
                        {this.state.error && this.state.error.toString()}
                    </div>
                    <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.9em', color: '#ccc' }}>
                        {this.state.errorInfo && this.state.errorInfo.componentStack}
                    </pre>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
