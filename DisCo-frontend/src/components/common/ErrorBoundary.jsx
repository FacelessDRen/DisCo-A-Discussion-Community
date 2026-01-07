import React, { Component } from 'react'
import { Button, Alert } from 'react-bootstrap'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary container py-5">
          <Alert variant="danger">
            <Alert.Heading>Something went wrong</Alert.Heading>
            <p>We're sorry, but an unexpected error has occurred.</p>
            <hr />
            <div className="d-flex justify-content-between">
              <Button variant="primary" onClick={this.handleReload}>
                Reload Page
              </Button>
              <Button variant="outline-secondary" as="a" href="/">
                Go Home
              </Button>
            </div>
          </Alert>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary