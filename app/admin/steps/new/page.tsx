import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function NewStepPage() {
  const supabase = await createClient()
  
  // Get all flavors for the dropdown
  const { data: flavors } = await supabase
    .from('humor_flavors')
    .select('id, slug')
    .order('slug', { ascending: true })

  async function createStep(formData: FormData) {
    'use server'
    
    const supabase = await createClient()
    const humor_flavor_id = parseInt(formData.get('humor_flavor_id') as string)
    const order_by = parseInt(formData.get('order_by') as string)
    const llm_temperature = parseFloat(formData.get('llm_temperature') as string)
    const llm_input_type_id = parseInt(formData.get('llm_input_type_id') as string)

    await supabase
      .from('humor_flavor_steps')
      .insert({
        humor_flavor_id,
        order_by,
        llm_temperature,
        llm_input_type_id,
        created_datetime_utc: new Date().toISOString()
      })

    redirect('/admin/steps')
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px', color: '#333' }}>
        Add New Step
      </h1>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <form action={createStep}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
              Humor Flavor
            </label>
            <select
              name="humor_flavor_id"
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px'
              }}
            >
              <option value="">Select a flavor...</option>
              {flavors?.map((flavor: any) => (
                <option key={flavor.id} value={flavor.id}>
                  {flavor.slug}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
              Order
            </label>
            <input
              type="number"
              name="order_by"
              required
              min="1"
              defaultValue="1"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
              LLM Temperature
            </label>
            <input
              type="number"
              name="llm_temperature"
              step="0.1"
              min="0"
              max="2"
              defaultValue="0.7"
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
              LLM Input Type ID
            </label>
            <input
              type="number"
              name="llm_input_type_id"
              required
              min="1"
              defaultValue="1"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px'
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
              Create Step
            </button>
            <a href="/admin/steps" style={{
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