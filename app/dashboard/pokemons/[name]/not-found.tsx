import Link from "next/link";

export default function PokemonNotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center p-6 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-xl p-8 text-center">
        <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-amber-50 dark:bg-amber-900 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10 text-amber-600 dark:text-amber-200"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2v2"
            />
            <path
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 20v2"
            />
            <circle cx="12" cy="12" r="8" strokeWidth="1.5" />
            <path
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.5 9.5L14.5 14.5"
            />
          </svg>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Pokémon no encontrado
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-300 mb-4">
          No hemos podido encontrar el Pokémon que buscas. Revisa el Nombre o
          vuelve a la lista para intentarlo con otro.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard/pokemons"
            className="inline-flex items-center justify-center px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-md shadow-sm"
          >
            Volver a la lista
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Ir al inicio
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Si esto persiste, revisa la URL o contacta al equipo de soporte.
        </p>
      </div>
    </main>
  );
}
