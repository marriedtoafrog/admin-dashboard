import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default function NewFlavorPage() {
  async function createFlavor(formData: FormData) {
    'use server'
    
    const supabase = await createClient()
    const name = formData.get('name') as string
    const description = formData.get('description') as string

    await supabase
      .from('humor_flavors')
      .insert({
        name,
        description,
        created_datetime_utc: new Date().toISOString()
      })

    redirect('/admin/flavors')
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px', color: '#333' }}>
        Add New Flavor
      </h1>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <form action={createFlavor}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
              Flavor Name
            </label>
            <input
              type="text"
              name="name"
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
              Create Flavor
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
      </div>
    </div>
  )
}