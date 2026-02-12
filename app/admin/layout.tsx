import { createClient } from '@/lib/supabase/server'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>
          🔐 Admin Dashboard
        </h1>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span>{user?.email}</span>
          <form action="/auth/signout" method="post">
            <button style={{
              padding: '8px 16px',
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '1px solid white',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}>
              Sign Out
            </button>
          </form>
        </div>
      </div>

      {/* Navigation */}
      <div style={{
        background: 'white',
        padding: '0 40px',
        borderBottom: '1px solid #e5e5e5'
      }}>
        <nav style={{ display: 'flex', gap: '30px' }}>
          <a href="/admin" style={{
            padding: '15px 0',
            textDecoration: 'none',
            color: '#333',
            fontWeight: '500',
            borderBottom: '2px solid transparent',
            transition: 'border-color 0.2s'
          }}>
            📊 Dashboard
          </a>
          <a href="/admin/users" style={{
            padding: '15px 0',
            textDecoration: 'none',
            color: '#333',
            fontWeight: '500',
            borderBottom: '2px solid transparent'
          }}>
            👥 Users
          </a>
          <a href="/admin/images" style={{
            padding: '15px 0',
            textDecoration: 'none',
            color: '#333',
            fontWeight: '500',
            borderBottom: '2px solid transparent'
          }}>
            🖼️ Images
          </a>
          <a href="/admin/captions" style={{
            padding: '15px 0',
            textDecoration: 'none',
            color: '#333',
            fontWeight: '500',
            borderBottom: '2px solid transparent'
          }}>
            💬 Captions
          </a>
          <a href="/admin/flavors" style={{
            padding: '15px 0',
            textDecoration: 'none',
            color: '#333',
            fontWeight: '500',
            borderBottom: '2px solid transparent'
          }}>
          🎨 Flavors
          </a>
          <a href="/admin/steps" style={{
            padding: '15px 0',
            textDecoration: 'none',
            color: '#333',
            fontWeight: '500',
            borderBottom: '2px solid transparent'
          }}>
          📋 Steps
          </a>
        </nav>
      </div>

      {/* Content */}
      <div style={{ padding: '40px' }}>
        {children}
      </div>
    </div>
  )
}