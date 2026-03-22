import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '8px',
  fontFamily: "'Playfair Display', serif",
  fontWeight: 600,
  fontSize: '0.95rem',
  color: '#1a1a1a',
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  border: '1px solid #d5c8ce',
  borderRadius: '8px',
  fontSize: '0.95rem',
  fontFamily: "'DM Sans', sans-serif",
  background: '#faf8f9',
}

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
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        fontSize: '2rem',
        color: '#1a1a1a',
        textAlign: 'center',
        marginBottom: '30px',
      }}>
        add new flavor
      </h1>

      <div style={{
        background: '#ffffff',
        borderRadius: '12px',
        padding: '32px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <form action={createFlavor}>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>flavor name</label>
            <input type="text" name="name" required style={inputStyle} />
          </div>
          <div style={{ marginBottom: '28px' }}>
            <label style={labelStyle}>description</label>
            <textarea name="description" rows={4} style={{ ...inputStyle, fontFamily: "'DM Sans', sans-serif" }} />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: '0.95rem',
              background: 'rgba(160, 130, 150, 0.6)',
              color: '#1a1a1a',
              border: 'none',
              padding: '12px 28px',
              borderRadius: '6px',
              cursor: 'pointer',
            }}>
              create flavor
            </button>
            <a href="/admin/flavors" style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: '0.95rem',
              background: '#f0e8ec',
              color: '#4a4a4a',
              textDecoration: 'none',
              padding: '12px 28px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
            }}>
              cancel
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
