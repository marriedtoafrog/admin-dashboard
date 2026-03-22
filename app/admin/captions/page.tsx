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
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        fontSize: '2.2rem',
        color: '#1a1a1a',
        textAlign: 'center',
        marginBottom: '30px',
      }}>
        caption management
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
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>caption</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>public</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>like count</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>created</th>
            </tr>
          </thead>
          <tbody>
            {captions?.map((caption: any) => (
              <tr key={caption.id} style={{ borderBottom: '1px solid #f0e8ec' }}>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', maxWidth: '400px' }}>{caption.content || 'No content'}</td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    padding: '3px 12px',
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    background: caption.is_public ? 'rgba(120, 160, 120, 0.2)' : 'rgba(200, 170, 80, 0.2)',
                    color: caption.is_public ? '#3d6b3d' : '#7a6520',
                  }}>
                    {caption.is_public ? 'Yes' : 'No'}
                  </span>
                </td>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem' }}>{caption.like_count || 0}</td>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', color: '#6b5b63' }}>{new Date(caption.created_datetime_utc).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
