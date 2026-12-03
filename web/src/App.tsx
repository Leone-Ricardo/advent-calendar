import { useState } from 'react'
import Snowfall from 'react-cinematic-snow'
import { useDoors, type Door as DoorType } from './hooks/useDoors'
import { Door } from './components/Door'
import { DoorModal } from './components/DoorModal'

export default function App() {
  const { doors, loading, openDoor } = useDoors()
  const [selected, setSelected] = useState<DoorType | null>(null)

  if (loading) {
    return (
      <main className="relative min-h-screen bg-gradient-to-b from-slate-900 to-red-950 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Snowfall density={400} speed={0.6} wind={0.1} color="#ffffff" />
        </div>
        <p className="relative z-10 text-white text-lg animate-pulse">
          Carregando calendário... 🎄
        </p>
      </main>
    )
  }

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-slate-900 to-red-950 p-6 sm:p-10 overflow-hidden">
      {/* Efeito de neve no fundo */}
      <div className="absolute inset-0 z-0">
        <Snowfall density={800} speed={0.8} wind={0.1} color="#ffffff" />
      </div>

      {/* Conteúdo na frente */}
      <div className="relative z-10">
        <h1 className="text-white text-3xl sm:text-4xl font-bold text-center mb-2 drop-shadow-lg">
          🎄 Calendário do Advento
        </h1>
        <p className="text-white/60 text-center mb-8 text-sm">
          Clique em uma portinha para revelar a surpresa
        </p>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 sm:gap-4 max-w-2xl mx-auto">
          {doors.map((door) => (
            <Door
              key={door.id}
              day={door.day}
              opened={!!door.opened_at}
              onClick={async () => {
                const updated = await openDoor(door.id)
                if (updated) setSelected(updated)
              }}
            />
          ))}
        </div>
      </div>

      {selected && (
        <DoorModal door={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  )
}