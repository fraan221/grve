export default function GymOwnerPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Panel del Gimnasio</h1>
        <p className="text-zinc-400">Gestiona tu gimnasio y equipo</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Socios activos</p>
          <p className="mt-1 text-3xl font-bold text-white">0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Entrenadores</p>
          <p className="mt-1 text-3xl font-bold text-white">0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Rutinas activas</p>
          <p className="mt-1 text-3xl font-bold text-white">0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Plan actual</p>
          <p className="mt-1 text-3xl font-bold text-emerald-400">Free</p>
        </div>
      </div>
    </div>
  );
}
