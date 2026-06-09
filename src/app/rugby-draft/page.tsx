import GameShell from '@/components/rugby-draft/GameShell'

export const metadata = {
  title: 'Rugby Draft',
  description: 'Spin squads. Draft your XV. Win it all.',
}

export default function RugbyDraftPage() {
  return (
    <div className="min-h-screen bg-[#0a0a12]">
      <GameShell />
    </div>
  )
}
