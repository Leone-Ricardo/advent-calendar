export type EfeitoKey = 'romantico' | 'carvao' | 'estrela' | 'padrao'

export const efeitos: Record<EfeitoKey, {
  bg: string
  icone: string
  animacao: string
  texto: string
}> = {
  romantico: {
    bg: 'bg-gradient-to-br from-pink-500/30 to-red-500/30 border-pink-300/40',
    icone: '💖',
    animacao: 'animate-pulse',
    texto: 'text-pink-100',
  },
  carvao: {
    bg: 'bg-gradient-to-br from-gray-700 to-black border-gray-500/40',
    icone: '🪨',
    animacao: 'animate-bounce',
    texto: 'text-gray-200',
  },
  estrela: {
    bg: 'bg-gradient-to-br from-yellow-400/30 to-amber-600/30 border-yellow-300/40',
    icone: '⭐',
    animacao: 'animate-spin-slow',
    texto: 'text-yellow-100',
  },
  padrao: {
    bg: 'bg-white/10 border-white/20',
    icone: '🎁',
    animacao: '',
    texto: 'text-white',
  },
}