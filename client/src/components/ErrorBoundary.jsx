import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info)
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null })
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: 'var(--paper)',
            color: 'var(--ink)',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '480px' }}>
            <span
              style={{
                display: 'inline-block',
                width: '46px',
                height: '52px',
                clipPath: 'var(--hex)',
                background: 'var(--accent)',
                marginBottom: '20px',
              }}
            />
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', marginBottom: '12px' }}>
              Something went wrong.
            </h1>
            <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
              An unexpected error occurred while rendering this page. You can
              safely return to the home page.
            </p>
            <button
              type="button"
              className="btn"
              onClick={this.handleReload}
            >
              Back to home
              <span className="ar">
                <span>→</span>
                <span>→</span>
              </span>
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}