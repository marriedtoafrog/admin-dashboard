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
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '32px', color: '#333' }}>Image Management</h1>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Total images: {images?.length || 0}
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {images?.map((image: any) => (
          <div key={image.id} style={{
            background: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {image.url && (
              <img 
                src={image.url} 
                alt="User upload"
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover'
                }}
              />
            )}
            <div style={{ padding: '15px' }}>
              <p style={{ fontSize: '12px', color: '#999', marginBottom: '5px' }}>
                ID: {image.id.substring(0, 8)}...
              </p>
              <p style={{ fontSize: '12px', color: '#666' }}>
                Created: {new Date(image.created_datetime_utc).toLocaleDateString()}
              </p>
              <p style={{ fontSize: '12px', color: '#666' }}>
                Public: {image.is_public ? 'Yes' : 'No'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}