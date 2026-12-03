import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { EfeitoKey } from '../lib/efeitos'

export type Surpresa = {
  nome_convidado: string | null
  surpresa: string
  efeito: EfeitoKey
}

export function useSurpresa() {
  const [dados, setDados] = useState<Surpresa | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const hash = window.location.hash.replace('#', '').trim()

    async function fetchSurpresa() {
      if (hash) {
        const { data } = await supabase
          .from('advent_presentes')
          .select('nome_convidado, surpresa, efeito')
          .eq('token', hash)
          .single()

        if (data) {
          setDados({
            nome_convidado: data.nome_convidado,
            surpresa: data.surpresa,
            efeito: (data.efeito ?? 'padrao') as EfeitoKey,
          })
          setLoading(false)
          return
        }
      }

      // Fallback: visitante sem hash → surpresa aleatória
      const { data: aleatorias } = await supabase
        .from('advent_surpresas_aleatorias')
        .select('mensagem')

      if (aleatorias && aleatorias.length > 0) {
        const idx = Math.floor(Math.random() * aleatorias.length)
        setDados({
          nome_convidado: null,
          surpresa: aleatorias[idx].mensagem,
          efeito: 'padrao',
        })
      }
      setLoading(false)
    }

    fetchSurpresa()
  }, [])

  return { dados, loading }
}