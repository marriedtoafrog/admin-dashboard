import { createClient } from '@/lib/supabase/server'

const statCardStyle: React.CSSProperties = {
  background: 'rgba(120, 90, 110, 0.55)',
  border: '1px solid rgba(120, 90, 110, 0.3)',
  borderRadius: '10px',
  padding: '28px 24px',
  backdropFilter: 'blur(8px)',
}

const statLabelStyle: React.CSSProperties = {
  fontFamily: "'Playfair Display', serif",
  fontWeight: 700,
  fontSize: '1.3rem',
  color: '#1a1a1a',
}

const statValueStyle: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 300,
  fontSize: '2.8rem',
  color: '#1a1a1a',
  marginTop: '8px',
}

export default async function AdminDashboard() {
  const supabase = await createClient()

  const { count: totalUsers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })

  const { count: totalCaptions } = await supabase
    .from('captions')
    .select('*', { count: 'exact', head: true })

  const { count: totalVotes } = await supabase
    .from('caption_votes')
    .select('*', { count: 'exact', head: true })

  const { count: totalImages } = await supabase
    .from('images')
    .select('*', { count: 'exact', head: true })

  const { data: recentCaptions } = await supabase
    .from('captions')
    .select('content, created_datetime_utc')
    .order('created_datetime_utc', { ascending: false })
    .limit(5)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Overview title */}
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        fontSize: '2.2rem',
        color: '#1a1a1a',
        textAlign: 'center',
        marginBottom: '30px',
      }}>
        overview
      </h1>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '40px',
      }}>
        <div style={statCardStyle}>
          <div style={statLabelStyle}>total users</div>
          <div style={statValueStyle}>{totalUsers || 0}</div>
        </div>
        <div style={statCardStyle}>
          <div style={statLabelStyle}>total captions</div>
          <div style={statValueStyle}>{totalCaptions || 0}</div>
        </div>
        <div style={statCardStyle}>
          <div style={statLabelStyle}>total votes</div>
          <div style={statValueStyle}>{totalVotes || 0}</div>
        </div>
        <div style={statCardStyle}>
          <div style={statLabelStyle}>total images</div>
          <div style={statValueStyle}>{totalImages || 0}</div>
        </div>
      </div>

      {/* Recent Captions */}
      <div style={{
        background: '#ffffff',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: '1.6rem',
          color: '#1a1a1a',
          marginBottom: '20px',
          textAlign: 'center',
        }}>
          recent captions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {recentCaptions?.map((caption: any, index: number) => (
            <div key={index} style={{
              padding: '14px 18px',
              background: '#faf5f7',
              borderRadius: '8px',
              borderLeft: '3px solid #c4a9b3',
            }}>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                color: '#1a1a1a',
                marginBottom: '4px',
                fontSize: '0.95rem',
              }}>
                {caption.content}
              </p>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.75rem',
                color: '#9a8a90',
              }}>
                {new Date(caption.created_datetime_utc).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
