import { createClient } from '@/lib/supabase/server'

export default async function AdminDashboard() {
  const supabase = await createClient()
  
  // Get stats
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

  // Get recent activity
  const { data: recentCaptions } = await supabase
    .from('captions')
    .select('content, created_datetime_utc')
    .order('created_datetime_utc', { ascending: false })
    .limit(5)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px', color: '#333' }}>
        Dashboard Overview
      </h1>
      
      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>
            Total Users
          </div>
          <div style={{ fontSize: '48px', fontWeight: 'bold' }}>
            {totalUsers || 0}
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          color: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>
            Total Captions
          </div>
          <div style={{ fontSize: '48px', fontWeight: 'bold' }}>
            {totalCaptions || 0}
          </div>
        </div>
        
        <div style={{
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          color: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>
            Total Votes
          </div>
          <div style={{ fontSize: '48px', fontWeight: 'bold' }}>
            {totalVotes || 0}
          </div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          color: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>
            Total Images
          </div>
          <div style={{ fontSize: '48px', fontWeight: 'bold' }}>
            {totalImages || 0}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '24px', marginBottom: '20px', color: '#333' }}>
          Recent Captions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {recentCaptions?.map((caption: any, index: number) => (
            <div key={index} style={{
              padding: '15px',
              background: '#f9f9f9',
              borderRadius: '8px',
              borderLeft: '4px solid #667eea'
            }}>
              <p style={{ color: '#333', marginBottom: '5px' }}>
                {caption.content}
              </p>
              <p style={{ fontSize: '12px', color: '#999' }}>
                {new Date(caption.created_datetime_utc).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}