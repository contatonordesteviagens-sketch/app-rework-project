import React, { Component, ErrorInfo, ReactNode } from "react";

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
        console.error("Uncaught error:", error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground">
                    <h1 className="text-2xl font-bold text-destructive mb-4">Algo deu errado! 😵</h1>
                    <p className="mb-4 text-muted-foreground">Ocorreu um erro inesperado na aplicação.</p>
                    <div className="bg-secondary p-4 rounded-lg overflow-auto max-w-full mb-6 border border-border">
                        <code className="text-xs font-mono">{this.state.error?.message}</code>
                    </div>
                    <button
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-bold"
                        onClick={() => window.location.reload()}
                    >
                        Tentar Novamente
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
