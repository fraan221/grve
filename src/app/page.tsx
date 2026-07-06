import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-white">
          GRVE
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Gestión de rutinas de gimnasio. Conecta entrenadores con socios.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:bg-zinc-800"
          >
            Crear cuenta
          </Link>
        </div>

        <div className="mt-16 grid gap-6 text-left sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="mb-3 text-emerald-400">🏋️</div>
            <h3 className="font-semibold text-white">Rutinas personalizadas</h3>
            <p className="mt-1 text-sm text-zinc-400">
              Entrenadores crean rutinas adaptadas a cada socio.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="mb-3 text-emerald-400">📊</div>
            <h3 className="font-semibold text-white">Seguimiento</h3>
            <p className="mt-1 text-sm text-zinc-400">
              Registra tu progreso y mantén tu racha activa.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="mb-3 text-emerald-400">💬</div>
            <h3 className="font-semibold text-white">Comunicación</h3>
            <p className="mt-1 text-sm text-zinc-400">
              Chat directo entre entrenador y socio.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
