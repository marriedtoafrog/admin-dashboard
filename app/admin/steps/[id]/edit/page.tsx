import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

interface PageProps {
  params: Promise<{ id: string }>
}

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

export default async function EditStepPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: step } = await supabase
    .from('humor_flavor_steps')
    .select('*')
    .eq('id', id)
    .single()

  const { data: flavors } = await supabase
    .from('humor_flavors')
    .select('id, slug')
    .order('slug', { ascending: true })

  if (!step) {
    return <div style={{ fontFamily: "'DM Sans', sans-serif", textAlign: 'center', padding: '60px', color: '#6b5b63' }}>Step not found</div>
  }

  async function updateStep(formData: FormData) {
    'use server'
    const supabase = await createClient()
    const humor_flavor_id = parseInt(formData.get('humor_flavor_id') as string)
    const order_by = parseInt(formData.get('order_by') as string)
    const llm_temperature = parseFloat(formData.get('llm_temperature') as string)
    const llm_input_type_id = parseInt(formData.get('llm_input_type_id') as string)

    await supabase
      .from('humor_flavor_steps')
      .update({
        humor_flavor_id,
        order_by,
        llm_temperature,
        llm_input_type_id,
        modified_datetime_utc: new Date().toISOString()
      })
      .eq('id', id)

    redirect('/admin/steps')
  }

  async function deleteStep() {
    'use server'
    const supabase = await createClient()
    await supabase.from('humor_flavor_steps').delete().eq('id', id)
    redirect('/admin/steps')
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
        edit step
      </h1>

      <div style={{
        background: '#ffffff',
        borderRadius: '12px',
        padding: '32px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <form action={updateStep}>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>humor flavor</label>
            <select name="humor_flavor_id" required defaultValue={step.humor_flavor_id} style={inputStyle}>
              {flavors?.map((flavor: any) => (
                <option key={flavor.id} value={flavor.id}>{flavor.slug}</option>
              ))}
            </select>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>order</label>
            <input type="number" name="order_by" required min="1" defaultValue={step.order_by} style={inputStyle} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>LLM temperature</label>
            <input type="number" name="llm_temperature" step="0.1" min="0" max="2" defaultValue={step.llm_temperature || 0.7} style={inputStyle} />
          </div>
          <div style={{ marginBottom: '28px' }}>
            <label style={labelStyle}>LLM input type ID</label>
            <input type="number" name="llm_input_type_id" required min="1" defaultValue={step.llm_input_type_id} style={inputStyle} />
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
              save changes
            </button>
            <a href="/admin/steps" style={{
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

        <div style={{ marginTop: '30px', paddingTop: '30px', borderTop: '1px solid #f0e8ec' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: '#9a8a90', marginBottom: '14px', fontSize: '0.85rem' }}>
            danger zone — deleting this step cannot be undone.
          </p>
          <form action={deleteStep}>
            <button type="submit" style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: '0.9rem',
              background: '#c0392b',
              color: '#ffffff',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '6px',
              cursor: 'pointer',
            }}>
              delete step
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
