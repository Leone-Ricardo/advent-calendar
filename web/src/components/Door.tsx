type DoorProps = {
  day: number
  opened: boolean
  onClick: () => void
}

export function Door({ day, opened, onClick }: DoorProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative aspect-square rounded-3xl p-4 font-bold text-2xl
        transition-all duration-200 select-none
        ${opened
          ? 'bg-green-200 text-green-800 shadow-[inset_0_-5px_10px_rgba(0,0,0,0.15)]'
          : 'bg-red-500 text-white shadow-[0_10px_20px_rgba(0,0,0,0.25),inset_0_-5px_10px_rgba(0,0,0,0.2)] active:translate-y-1 hover:bg-red-600'}
      `}
    >
      {opened ? '🎁' : day}
    </button>
  )
}