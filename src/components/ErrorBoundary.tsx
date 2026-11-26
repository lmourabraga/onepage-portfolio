import React, { Component } from "react";
import { ErrorPage } from "@/pages/ErrorPage";
import type { IErrorBoundaryProps, IErrorBoundaryState } from "@/interfaces";

export class ErrorBoundary extends Component<
  IErrorBoundaryProps,
  IErrorBoundaryState
> {
  constructor(props: IErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError = (error: Error): IErrorBoundaryState => ({
    hasError: true,
    error,
    errorInfo: null,
  });

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error("ErrorBoundary caught an unhandled error:", error, errorInfo);
    this.setState({
      error,
      errorInfo: errorInfo.componentStack || null,
    });
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.hash = "";
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <ErrorPage
          lang={this.props.lang || "en"}
          error={this.state.error}
          errorInfo={this.state.errorInfo}
          onTryAgain={this.handleReset}
          onBackToHome={() => {
            this.setState({ hasError: false });
            window.location.hash = "";
          }}
          onBackToArticles={() => {
            this.setState({ hasError: false });
            window.location.hash = "#all-articles";
          }}
        />
      );
    }

    return this.props.children;
  }
}
