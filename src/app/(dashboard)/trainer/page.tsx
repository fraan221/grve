export default function TrainerPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Panel del Entrenador</h1>
        <p className="text-zinc-400">Gestiona las rutinas de tus clientes</p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-lg font-semibold text-white">Mis Clientes</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Aún no tienes clientes asignados.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Clientes activos</p>
          <p className="mt-1 text-3xl font-bold text-white">0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Rutinas creadas</p>
          <p className="mt-1 text-3xl font-bold text-white">0</p>
        </div>
      </div>
    </div>
  );
}
