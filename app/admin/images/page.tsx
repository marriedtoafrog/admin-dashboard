import { createClient } from '@/lib/supabase/server'

export default async function ImagesPage() {
  const supabase = await createClient()

  const { data: images } = await supabase
    .from('images')
    .select('*')
    .order('created_datetime_utc', { ascending: false })
    .limit(50)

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
        image management
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
      }}>
        {images?.map((image: any) => (
          <div key={image.id} style={{
            background: '#ffffff',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}>
            {image.url && (
              <img
                src={image.url}
                alt="User upload"
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            )}
            <div style={{ padding: '14px 16px' }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: '#9a8a90', marginBottom: '4px' }}>
                ID: {image.id.substring(0, 8)}...
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: '#6b5b63' }}>
                {new Date(image.created_datetime_utc).toLocaleDateString()}
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: '#6b5b63' }}>
                Public: {image.is_public ? 'Yes' : 'No'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
