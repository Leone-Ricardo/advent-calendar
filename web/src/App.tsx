import { useEffect } from 'react'
import { supabase } from './lib/supabase'

export default function App() {
  useEffect(() => {
    supabase.auth.getSession().then(({ error }) => {
      if (error) console.error('❌ Erro Supabase:', error)
      else console.log('✅ Supabase conectado!')
    })
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-red-950 flex items-center justify-center">
      <h1 className="text-white text-4xl font-bold">🎄 Advent Calendar</h1>
    </main>
  )
}