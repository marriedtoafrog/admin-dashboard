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
      background: 'linear-gradient(180deg, #e8c8d8 0%, #ddb8cf 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.7)',
        borderRadius: '12px',
        padding: '60px 50px',
        textAlign: 'center',
        maxWidth: '420px',
        width: '100%',
        backdropFilter: 'blur(10px)',
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: '2rem',
          color: '#1a1a1a',
          marginBottom: '8px',
        }}>
          admin panel
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.9rem',
          color: '#6b5b63',
          marginBottom: '32px',
        }}>
          sign in to access the dashboard
        </p>
        <form action={signInWithGoogle}>
          <button type="submit" style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            fontSize: '1rem',
            background: 'rgba(160, 130, 150, 0.6)',
            color: '#1a1a1a',
            border: 'none',
            padding: '14px 40px',
            cursor: 'pointer',
            borderRadius: '6px',
            width: '100%',
          }}>
            sign in with Google
          </button>
        </form>
      </div>
    </div>
  )
}
