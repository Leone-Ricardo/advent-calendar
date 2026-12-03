import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export type Door = {
  id: number
  day: number
  content: string
  image_url: string | null
  opened_at: string | null
}

export function useDoors() {
  const [doors, setDoors] = useState<Door[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('advent_doors')
      .select('id, day, content, image_url, opened_at')
      .order('day')
      .then(({ data, error }) => {
        if (error) console.error('Erro ao carregar portas:', error)
        else setDoors(data ?? [])
        setLoading(false)
      })
  }, [])

  async function openDoor(id: number) {
    const { data, error } = await supabase
      .from('advent_doors')
      .update({ opened_at: new Date().toISOString() })
      .eq('id', id)
      .is('opened_at', null)
      .select()
      .single()

    if (error || !data) {
      console.error('Erro ao abrir porta:', error)
      return null
    }

    setDoors((prev) => prev.map((d) => (d.id === data.id ? data : d)))
    return data
  }

  return { doors, loading, openDoor }
}