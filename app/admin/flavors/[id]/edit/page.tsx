import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function EditFlavorPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data: flavor } = await supabase
    .from('humor_flavors')
    .select('*')
    .eq('id', id)
    .single()

  if (!flavor) {
    return <div>Flavor not found</div>
  }

  async function updateFlavor(formData: FormData) {
    'use server'
    
    const supabase = await createClient()
    const name = formData.get('name') as string
    const description = formData.get('description') as string

    await supabase
      .from('humor_flavors')
      .update({
        name,
        description,
        modified_datetime_utc: new Date().toISOString()
      })
      .eq('id', id)

    redirect('/admin/flavors')
  }

  async function deleteFlavor() {
    'use server'
    
    const supabase = await createClient()
    await supabase
      .from('humor_flavors')
      .delete()
      .eq('id', id)

    redirect('/admin/flavors')
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px', color: '#333' }}>
        Edit Flavor
      </h1>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <form action={updateFlavor}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
              Flavor Name
            </label>
            <input
              type="text"
              name="name"
              defaultValue={flavor.name}
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px'
              }}
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
              Description
            </label>
            <textarea
              name="description"
              defaultValue={flavor.description || ''}
              rows={4}
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              Save Changes
            </button>
            <a href="/admin/flavors" style={{
              padding: '12px 24px',
              background: '#f0f0f0',
              color: '#333',
              textDecoration: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center'
            }}>
              Cancel
            </a>
          </div>
        </form>

        <div style={{ marginTop: '30px', paddingTop: '30px', borderTop: '1px solid #e5e5e5' }}>
          <p style={{ color: '#666', marginBottom: '15px', fontSize: '14px' }}>
            Danger Zone: Deleting this flavor cannot be undone.
          </p>
          <form action={deleteFlavor}>
            <button type="submit" style={{
              padding: '12px 24px',
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              Delete Flavor
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}