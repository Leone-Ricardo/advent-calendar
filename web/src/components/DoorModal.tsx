type DoorModalProps = {
  door: { day: number; content: string; image_url?: string | null }
  onClose: () => void
}

export function DoorModal({ door, onClose }: DoorModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="max-w-md w-full rounded-3xl p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-white/60 text-sm mb-1">Dia {door.day}</p>
        <h2 className="text-white text-xl font-semibold mb-4 leading-relaxed">
          {door.content}
        </h2>
        {door.image_url && (
          <img
            src={door.image_url}
            alt={`Imagem do dia ${door.day}`}
            className="rounded-xl w-full mb-4"
          />
        )}
        <button
          onClick={onClose}
          className="w-full py-2 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition"
        >
          Fechar
        </button>
      </div>
    </div>
  )
}