import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function FlavorsPage() {
  const supabase = await createClient()
  
  const { data: flavors } = await supabase
    .from('humor_flavors')
    .select('*')
    .order('slug', { ascending: true })

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '30px' 
      }}>
        <div>
          <h1 style={{ fontSize: '32px', color: '#333' }}>Flavor Management</h1>
          <p style={{ color: '#666', marginTop: '10px' }}>
            Total flavors: {flavors?.length || 0}
          </p>
        </div>
        <Link href="/admin/flavors/new" style={{
          padding: '12px 24px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: '600'
        }}>
          + Add Flavor
        </Link>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9f9f9', borderBottom: '2px solid #e5e5e5' }}>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Slug</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Description</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Created</th>
              <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {flavors?.map((flavor: any) => (
              <tr key={flavor.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '15px', fontWeight: '500' }}>{flavor.slug}</td>
                <td style={{ padding: '15px', maxWidth: '400px' }}>
                  {flavor.description || 'No description'}
                </td>
                <td style={{ padding: '15px', fontSize: '14px', color: '#666' }}>
                  {new Date(flavor.created_datetime_utc).toLocaleDateString()}
                </td>
                <td style={{ padding: '15px' }}>
                  <Link href={`/admin/flavors/${flavor.id}/edit`} style={{
                    padding: '6px 12px',
                    background: '#4285f4',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontSize: '14px'
                  }}>
                    Edit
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