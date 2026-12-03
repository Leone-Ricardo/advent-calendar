import { useEffect, useState } from 'react'
import Snowfall from 'react-cinematic-snow'
import { supabase } from '../lib/supabase'
import { useSurpresa } from '../hooks/useSurpresa'
import { PresenteModal } from './PresenteModal'
import { efeitos, type EfeitoKey } from '../lib/efeitos'

type Presente = {
  id: number
  nome_presente: string
  surpresa: string
  efeito: EfeitoKey
  token: string | null
}

export function Arvore() {
  const { dados: surpresaDireta, loading: loadingSurpresa } = useSurpresa()
  const [presentes, setPresentes] = useState<Presente[]>([])
  const [loadingPresentes, setLoadingPresentes] = useState(true)
  const [selecionado, setSelecionado] = useState<Presente | null>(null)

  useEffect(() => {
    supabase
      .from('advent_presentes')
      .select('id, nome_presente, surpresa, efeito, token')
      .order('id')
      .then(({ data, error }) => {
        if (error) console.error('Erro ao carregar presentes:', error)
        else setPresentes((data ?? []) as Presente[])
        setLoadingPresentes(false)
      })
  }, [])

  if (loadingSurpresa || loadingPresentes) {
    return (
      <main className="relative min-h-screen bg-gradient-to-b from-slate-900 to-red-950 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Snowfall density={400} speed={0.6} wind={0.1} color="#ffffff" />
        </div>
        <p className="relative z-10 text-white text-lg animate-pulse">
          Montando a árvore... 🎄
        </p>
      </main>
    )
  }

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-slate-900 to-red-950 p-6 sm:p-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Snowfall density={800} speed={0.8} wind={0.1} color="#ffffff" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-white text-3xl sm:text-4xl font-bold text-center mb-2 drop-shadow-lg">
          🎄 Árvore de Natal
        </h1>
        <p className="text-white/60 text-center mb-8 text-sm">
          {surpresaDireta?.nome_convidado
            ? `Um presente especial espera por você, ${surpresaDireta.nome_convidado}!`
            : 'Escolha um presente para revelar sua surpresa'}
        </p>

        {/* Se veio com hash e achou a pessoa, mostra o presente direto */}
        {surpresaDireta?.nome_convidado && (
          <div className="flex justify-center mb-8">
            <button
              onClick={() =>
                setSelecionado({
                  id: 0,
                  nome_presente: 'Seu presente',
                  surpresa: surpresaDireta.surpresa,
                  efeito: surpresaDireta.efeito,
                  token: null,
                })
              }
              className={`rounded-3xl p-8 border backdrop-blur-md shadow-[0_10px_20px_rgba(0,0,0,0.25),inset_0_-5px_10px_rgba(0,0,0,0.2)] active:translate-y-1 transition-all ${efeitos[surpresaDireta.efeito].bg}`}
            >
              <span className="text-6xl block mb-2">{efeitos[surpresaDireta.efeito].icone}</span>
              <span className="text-white font-medium">Abrir meu presente</span>
            </button>
          </div>
        )}

        {/* Árvore de presentes (modo geral) */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
          {presentes.map((p) => {
            const estilo = efeitos[p.efeito] ?? efeitos.padrao
            return (
              <button
                key={p.id}
                onClick={() => setSelecionado(p)}
                className={`aspect-square rounded-3xl p-4 border backdrop-blur-sm
                  shadow-[0_10px_20px_rgba(0,0,0,0.25),inset_0_-5px_10px_rgba(0,0,0,0.2)]
                  active:translate-y-1 hover:brightness-110 transition-all
                  flex flex-col items-center justify-center ${estilo.bg}`}
              >
                <span className="text-3xl mb-1">{estilo.icone}</span>
                <span className="text-white/80 text-xs text-center leading-tight">
                  {p.nome_presente}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {selecionado && (
        <PresenteModal
          surpresa={selecionado.surpresa}
          nome={surpresaDireta?.nome_convidado}
          efeito={selecionado.efeito}
          onClose={() => setSelecionado(null)}
        />
      )}
    </main>
  )
}