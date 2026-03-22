import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function StepsPage() {
  const supabase = await createClient()

  const { data: steps } = await supabase
    .from('humor_flavor_steps')
    .select(`
      *,
      humor_flavors (
        slug,
        description
      )
    `)
    .order('humor_flavor_id', { ascending: true })
    .order('order_by', { ascending: true })

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '30px',
        position: 'relative',
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: '2.2rem',
          color: '#1a1a1a',
        }}>
          step management
        </h1>
        <Link href="/admin/steps/new" style={{
          position: 'absolute',
          right: 0,
          fontFamily: "'Playfair Display', serif",
          fontWeight: 600,
          fontSize: '0.9rem',
          background: 'rgba(160, 130, 150, 0.5)',
          color: '#1a1a1a',
          textDecoration: 'none',
          padding: '10px 22px',
          borderRadius: '6px',
        }}>
          add steps
        </Link>
      </div>

      <div style={{
        background: '#ffffff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#c4a9b3' }}>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>flavor</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>order</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>temperature</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>input type ID</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>created</th>
              <th style={{ padding: '16px 20px', textAlign: 'left', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>actions</th>
            </tr>
          </thead>
          <tbody>
            {steps?.map((step: any) => (
              <tr key={step.id} style={{ borderBottom: '1px solid #f0e8ec' }}>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '0.9rem' }}>{step.humor_flavors?.slug || `Flavor #${step.humor_flavor_id}`}</td>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem' }}>{step.order_by}</td>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem' }}>{step.llm_temperature || 'N/A'}</td>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem' }}>{step.llm_input_type_id}</td>
                <td style={{ padding: '14px 20px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', color: '#6b5b63' }}>{new Date(step.created_datetime_utc).toLocaleDateString()}</td>
                <td style={{ padding: '14px 20px' }}>
                  <Link href={`/admin/steps/${step.id}/edit`} style={{
                    fontFamily: "'DM Sans', sans-serif",
                    padding: '5px 14px',
                    background: 'rgba(160, 130, 150, 0.4)',
                    color: '#1a1a1a',
                    textDecoration: 'none',
                    borderRadius: '5px',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                  }}>
                    edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
