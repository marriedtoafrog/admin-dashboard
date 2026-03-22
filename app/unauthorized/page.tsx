export default function Unauthorized() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #e8c8d8 0%, #ddb8cf 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.7)',
        borderRadius: '12px',
        padding: '50px 40px',
        textAlign: 'center',
        maxWidth: '460px',
        backdropFilter: 'blur(10px)',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: '1.6rem',
          color: '#1a1a1a',
          marginBottom: '12px',
        }}>
          unauthorized
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          color: '#6b5b63',
          fontSize: '0.95rem',
          marginBottom: '24px',
        }}>
          you need superadmin permissions to access this area.
        </p>
        <a href="/" style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 600,
          fontSize: '0.95rem',
          background: 'rgba(160, 130, 150, 0.6)',
          color: '#1a1a1a',
          textDecoration: 'none',
          padding: '12px 28px',
          borderRadius: '6px',
          display: 'inline-block',
        }}>
          go back
        </a>
      </div>
    </div>
  )
}
