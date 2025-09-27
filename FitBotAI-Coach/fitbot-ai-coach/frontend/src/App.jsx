import React, { useEffect, useState } from 'react'
import Chat from './components/Chat'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export default function App() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    const s = supabase.auth.getSession().then(res => setSession(res.data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => listener?.subscription?.unsubscribe?.()
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-gray-50">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow p-6">
        <header className="mb-4">
          <h1 className="text-2xl font-bold">Aura AI (free-stack)</h1>
          <p className="text-sm text-gray-600">Chat with a free-tier LLM via Hugging Face</p>
        </header>

        <div>
          {!session ? (
            <Auth supabase={supabase} />
          ) : (
            <Chat supabase={supabase} session={session} />
          )}
        </div>
      </div>
    </div>
  )
}

function Auth({ supabase }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  async function signIn() {
    setStatus('Sending login link...')
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) setStatus(error.message)
    else setStatus('Check your email for the login link (magic link)')
  }

  return (
    <div className="space-y-3">
      <input className="border p-2 rounded w-full" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} />
      <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={signIn}>Sign in / Sign up</button>
      <div className="text-sm text-gray-500">{status}</div>
    </div>
  )
}
