import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-xl p-8 text-center">

        <div className="mx-auto mb-6 w-24 h-24 rounded-full bg-indigo-50 dark:bg-indigo-900 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-indigo-600 dark:text-indigo-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
            <circle cx="11" cy="11" r="6" strokeWidth="1.5" />
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M8 8l6 6" />
          </svg>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">Página no encontrada</h1>
        <p className="text-sm text-slate-500 dark:text-slate-300 mb-6">Lo sentimos, no hemos podido encontrar la página que buscas. Puede que la URL esté mal o que la página haya sido movida.</p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow-sm">
            Ir al inicio
          </Link>

          <Link href="/dashboard/main" className="inline-flex items-center justify-center px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
            Ir al dashboard
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-400">Si crees que esto es un error, contacta al equipo de soporte o revisa la URL.</p>
      </div>
    </main>
  )
}