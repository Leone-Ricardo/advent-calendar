import { useState } from 'react'
import { useDoors, type Door as DoorType } from './hooks/useDoors'
import { Door } from './components/Door'
import { DoorModal } from './components/DoorModal'

export default function App() {
  const { doors, loading, openDoor } = useDoors()
  const [selected, setSelected] = useState<DoorType | null>(null)

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-900 to-red-950 flex items-center justify-center">
        <p className="text-white text-lg animate-pulse">Carregando calendário... 🎄</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-red-950 p-6 sm:p-10">
      <h1 className="text-white text-3xl sm:text-4xl font-bold text-center mb-2">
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

      {selected && (
        <DoorModal door={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  )
}