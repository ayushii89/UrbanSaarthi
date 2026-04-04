import React, { Component } from 'react';

export default class ErrorLogger extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Send to local endpoint or just console.log
    console.error('FATAL REACT ERROR:', error, errorInfo);
    // Write to a local file using fetch (if we had a local server) but we can just render the error to the DOM!
    this.setState({ error: error.toString(), info: errorInfo.componentStack });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', background: 'red', color: 'white' }}>
          <h1>Something went wrong.</h1>
          <p>{this.state.error}</p>
          <pre>{this.state.info}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
