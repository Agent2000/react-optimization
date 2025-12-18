import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }
  componentDidCatch(error, errorInfo) {
    console.log("componentDidCatch Error ", error.message);
    console.log("componentDidCatch errorInfo ", errorInfo);
  }

  static getDerivedStateFromError(error) {
    console.log("getDerivedStateFromError Error ", error.message);
    return {
      hasError: true,
    };
  }

  render() {
    if (this.state.hasError) {
      return <h4>Что-то пошло не так</h4>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
