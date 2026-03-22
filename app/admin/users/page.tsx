import { createClient } from '@/lib/supabase/server'

export default async function UsersPage() {
  const supabase = await createClient()

  const { data: users } = await supabase
    .from('profiles')
    .select('*')
    .order('created_datetime_utc', { ascending: false })
    .limit(100)

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        fontSize: '2.2rem',
        color: '#1a1a1a',
        textAlign: 'center',
        marginBottom: '30px',
      }}>
        user management
      </h1>

      <div style={{
        background: '#ffffff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#c4a9b3' }}>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>email</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>superadmin</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>created</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user: any) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #f0e8ec' }}>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem' }}>{user.email || 'N/A'}</td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    padding: '3px 12px',
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    background: user.is_superadmin ? 'rgba(120, 160, 120, 0.2)' : 'rgba(180, 100, 100, 0.15)',
                    color: user.is_superadmin ? '#3d6b3d' : '#8b3a3a',
                  }}>
                    {user.is_superadmin ? 'Yes' : 'No'}
                  </span>
                </td>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', color: '#6b5b63' }}>
                  {new Date(user.created_datetime_utc).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
