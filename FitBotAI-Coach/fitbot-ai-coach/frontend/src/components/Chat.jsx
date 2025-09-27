import React, { useEffect, useState } from 'react'

export default function Chat({ supabase, session }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from('conversations')
        .select('*')
        .eq('user_id', session?.user?.id)
        .order('created_at', { ascending: true })
        .limit(50)
      if (!error && data) setMessages(data.map(d => ({ id: d.id, role: d.role, content: d.content })))
    })()
  }, [session, supabase])

  async function send() {
    if (!input) return
    const userMsg = { role: 'user', content: input }
    setMessages(m => [...m, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, user_id: session.user.id })
      })
      const json = await res.json()
      if (json?.output) {
        setMessages(m => [...m, { role: 'assistant', content: json.output }])
      } else {
        setMessages(m => [...m, { role: 'assistant', content: 'Sorry, no response.' }])
      }
    } catch (err) {
      setMessages(m => [...m, { role: 'assistant', content: 'Error: ' + err.message }])
    }

    setLoading(false)
  }

  return (
    <div>
      <div className="h-80 overflow-auto border rounded p-3 mb-3 bg-gray-50">
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block p-2 rounded ${m.role === 'user' ? 'bg-blue-100' : 'bg-white'}`}>{m.content}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input className="flex-1 border p-2 rounded" value={input} onChange={e => setInput(e.target.value)} placeholder="Ask something..." />
        <button className="px-4 py-2 rounded bg-green-600 text-white" onClick={send} disabled={loading}>{loading ? '...' : 'Send'}</button>
      </div>
    </div>
  )
}
