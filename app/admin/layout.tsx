import { createClient } from '@/lib/supabase/server'

const headerStyle: React.CSSProperties = {
  background: '#d5d0d0',
  padding: '20px 40px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}

const navLinkStyle: React.CSSProperties = {
  fontFamily: "'Playfair Display', serif",
  fontWeight: 600,
  fontSize: '0.95rem',
  color: '#1a1a1a',
  textDecoration: 'none',
  padding: '12px 0',
}

const signOutBtnStyle: React.CSSProperties = {
  fontFamily: "'Playfair Display', serif",
  fontWeight: 600,
  fontSize: '0.85rem',
  background: 'rgba(160, 130, 150, 0.5)',
  color: '#1a1a1a',
  border: 'none',
  padding: '8px 20px',
  borderRadius: '6px',
  cursor: 'pointer',
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #e8c8d8 0%, #ddb8cf 100%)' }}>
      {/* Header */}
      <div style={headerStyle}>
        <nav style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          <a href="/admin" style={navLinkStyle}>admin panel</a>
          <a href="/admin/users" style={navLinkStyle}>users</a>
          <a href="/admin/images" style={navLinkStyle}>images</a>
          <a href="/admin/captions" style={navLinkStyle}>captions</a>
          <a href="/admin/flavors" style={navLinkStyle}>flavors</a>
          <a href="/admin/steps" style={navLinkStyle}>steps</a>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.85rem',
            color: '#4a4a4a',
          }}>
            {user?.email}
          </span>
          <form action="/auth/signout" method="post">
            <button type="submit" style={signOutBtnStyle}>
              sign out
            </button>
          </form>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '40px' }}>
        {children}
      </div>
    </div>
  )
}
