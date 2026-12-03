import { useEffect } from 'react'
import { efeitos, type EfeitoKey } from '../lib/efeitos'

type PresenteModalProps = {
  surpresa: string
  nome?: string | null
  efeito: EfeitoKey
  onClose: () => void
}

export function PresenteModal({ surpresa, nome, efeito, onClose }: PresenteModalProps) {
  const estilo = efeitos[efeito] ?? efeitos.padrao

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`max-w-md w-full rounded-3xl p-8 border backdrop-blur-md shadow-[0_0_40px_rgba(255,255,255,0.15)] ${estilo.bg}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`text-6xl text-center mb-4 ${estilo.animacao}`}>
          {estilo.icone}
        </div>
        {nome && (
          <p className={`text-sm text-center mb-1 ${estilo.texto} opacity-70`}>
            Para {nome}
          </p>
        )}
        <h2 className={`text-xl font-semibold text-center leading-relaxed ${estilo.texto}`}>
          {surpresa}
        </h2>
        <button
          onClick={onClose}
          className="mt-6 w-full py-2 rounded-xl bg-white/20 text-white font-medium hover:bg-white/30 transition"
        >
          Fechar
        </button>
      </div>
    </div>
  )
}