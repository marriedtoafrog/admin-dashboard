import { createClient } from '@/lib/supabase/server'

export default async function CaptionsPage() {
  const supabase = await createClient()
  
  const { data: captions } = await supabase
    .from('captions')
    .select('*')
    .order('created_datetime_utc', { ascending: false })
    .limit(100)

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '32px', color: '#333' }}>Caption Management</h1>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Total captions: {captions?.length || 0}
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
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Caption</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Public</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Like Count</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Created</th>
            </tr>
          </thead>
          <tbody>
            {captions?.map((caption: any) => (
              <tr key={caption.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '15px', maxWidth: '400px' }}>
                  {caption.content || 'No content'}
                </td>
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    background: caption.is_public ? '#d4edda' : '#fff3cd',
                    color: caption.is_public ? '#155724' : '#856404'
                  }}>
                    {caption.is_public ? 'Yes' : 'No'}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  {caption.like_count || 0}
                </td>
                <td style={{ padding: '15px', fontSize: '14px', color: '#666' }}>
                  {new Date(caption.created_datetime_utc).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
