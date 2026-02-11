import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  async function signInWithGoogle() {
    'use server'
    const supabase = await createClient()
    const { data } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      },
    })
    
    if (data.url) {
      redirect(data.url)
    }
  }

  if (user) {
    redirect('/admin')
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '60px 40px',
        textAlign: 'center',
        boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
        maxWidth: '400px'
      }}>
        <h1 style={{ 
          fontSize: '32px',
          marginBottom: '15px',
          color: '#333'
        }}>
          🔐 Admin Dashboard
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#666',
          marginBottom: '30px'
        }}>
          Sign in to access the admin panel
        </p>
        <form action={signInWithGoogle}>
          <button type="submit" style={{
            padding: '15px 40px',
            background: '#4285f4',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600',
            boxShadow: '0 4px 12px rgba(66, 133, 244, 0.4)'
          }}>
            Sign in with Google
          </button>
        </form>
      </div>
    </div>
  )
}