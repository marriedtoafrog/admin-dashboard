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
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '32px', color: '#333' }}>User Management</h1>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Total users: {users?.length || 0}
        </p>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9f9f9', borderBottom: '2px solid #e5e5e5' }}>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Email</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Username</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Superadmin</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Created</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user: any) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '15px' }}>{user.email || 'N/A'}</td>
                <td style={{ padding: '15px' }}>{user.username || 'N/A'}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    background: user.is_superadmin ? '#d4edda' : '#f8d7da',
                    color: user.is_superadmin ? '#155724' : '#721c24'
                  }}>
                    {user.is_superadmin ? 'Yes' : 'No'}
                  </span>
                </td>
                <td style={{ padding: '15px', fontSize: '14px', color: '#666' }}>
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