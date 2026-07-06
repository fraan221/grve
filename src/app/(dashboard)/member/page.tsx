export default function MemberPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Mi Entrenamiento</h1>
        <p className="text-zinc-400">Tu rutina de hoy</p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-lg font-semibold text-white">Rutina del Día</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Aún no tienes una rutina asignada. Espera a que tu entrenador te asigne
          una.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Entrenamientos esta semana</p>
          <p className="mt-1 text-3xl font-bold text-white">0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Racha actual</p>
          <p className="mt-1 text-3xl font-bold text-emerald-400">0 días</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-sm text-zinc-400">Total levantado</p>
          <p className="mt-1 text-3xl font-bold text-white">0 kg</p>
        </div>
      </div>
    </div>
  );
}
