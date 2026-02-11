export default function Unauthorized() {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f5f5'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '12px',
          textAlign: 'center',
          maxWidth: '500px'
        }}>
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>🚫</h1>
          <h2 style={{ fontSize: '24px', marginBottom: '10px' }}>Unauthorized</h2>
          <p style={{ color: '#666' }}>
            You need superadmin permissions to access this area.
          </p>
          <a href="/" style={{
            display: 'inline-block',
            marginTop: '20px',
            padding: '10px 20px',
            background: '#667eea',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px'
          }}>
            Go Back
          </a>
        </div>
      </div>
    )
  }