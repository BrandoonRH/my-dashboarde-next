'use client' // Los archivos de error DEBEN ser Client Components en Next.js

import Link from 'next/link'
import { useEffect } from 'react'

/**
 * ARCHIVO: error.tsx
 *? 🌐 https://nextjs.org/docs/app/getting-started/error-handling
 * ------------------
 * Este componente actúa como un "ErrorBoundary" (Límite de Error).
 * Si cualquier componente hijo falla, Next.js detiene el renderizado
 * de esa sección y muestra esta interfaz en su lugar.
 */

export default function Error({
    error,
    reset,
}: {
    // 'error' contiene la información del fallo. 
    // 'digest' es un ID único para rastrear el error en los logs del servidor.
    error: Error & { digest?: string }
    
    // 'reset' es una función mágica que intenta volver a renderizar 
    // la página para ver si el error se soluciona.
    reset: () => void
}) {
    
    // Hook para efectos secundarios: Aquí registramos el error.
    useEffect(() => {
        // En producción, aquí enviarías el error a un servicio como Sentry o Datadog.
        console.error("Capturado por Error Boundary:", error)
    }, [error])

    return (
        /* Contenedor principal con fondo degradado que soporta modo oscuro */
        <div className="min-h-[60vh] flex items-center justify-center p-6 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
            
            {/* Tarjeta de Error */}
            <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-lg p-8 text-center">
                
                {/* Icono de Alerta Visual */}
                <div className="mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center bg-red-50 dark:bg-red-900">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-600 dark:text-red-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4" />
                        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 16h.01" />
                        <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
                    </svg>
                </div>

                {/* Mensaje amigable para el usuario */}
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
                    Algo salió mal
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-300 mb-4">
                    No pudimos cargar los Pokémon. Puedes intentar nuevamente o volver al inicio.
                </p>

                {/* Muestra el código de error (digest) solo si existe, útil para soporte técnico */}
                {error?.digest && (
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">
                        Código: <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{error.digest}</span>
                    </p>
                )}

                {/* Acciones de recuperación */}
                <div className="flex items-center justify-center gap-3">
                    {/* Botón de Reintento: Ejecuta la función reset() sin recargar toda la web */}
                    <button
                        onClick={() => reset()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        Reintentar
                    </button>

                    {/* Link de Navegación: Permite al usuario salir del estado de error de forma segura */}
                    <Link
                        href="/"
                        className="inline-flex items-center px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        Volver al inicio
                    </Link>
                </div>

                {/* Mensaje de ayuda adicional */}
                <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
                    Si esto persiste, comprueba tu conexión o contacta al equipo de soporte.
                </p>
            </div>
        </div>
    )
}

/* 
!¿Qué hace exactamente este archivo?
*1. El concepto de "Error Boundary"
    En React, un Error Boundary (Límite de Error) es un componente que envuelve a otros. Si algo falla dentro de un segmento de la ruta, el archivo error.tsx 
    reemplaza automáticamente el contenido que falló por la interfaz que definiste (el mensaje de "Algo salió mal"), 
    manteniendo el resto de la aplicación (como el menú de navegación o el footer) funcional.

*2. Desglose de las Propiedades (Props)
    Tu componente recibe dos argumentos clave:
    error: Es un objeto que contiene los detalles del fallo.
    error.digest: Es un código único que Next.js genera. Es muy útil porque, en producción, los errores detallados no se muestran al usuario por seguridad; 
    tú puedes usar ese código para buscar el error real en los logs de tu servidor.
    reset: Es una función que, al ejecutarla, intenta volver a renderizar el segmento que falló. 
    Es lo que permite que tu botón "Reintentar" funcione sin tener que refrescar toda la página manualmente. 

*3. El uso de useEffect
    Esto sirve para monitoreo. Cada vez que ocurre un error, se ejecuta esta función. 
    En un entorno profesional, aquí enviarías el error a servicios como Sentry, LogRocket o Datadog para saber qué le está fallando a tus usuarios en tiempo real.

?Puntos clave de tu implementación
*'use client': Los archivos de error siempre deben ser Client Components porque necesitan interactuar con hooks de React (como useEffect) y manejar eventos de clic para el botón de reseteo.

*Interfaz Amigable: Estás usando Tailwind CSS para crear una tarjeta visualmente atractiva. Esto es vital para la experiencia de usuario (UX), ya que un error "crudo" del navegador suele asustar a las personas.

*Botón de Reseteo: El botón que llama a reset() es la mejor práctica, ya que a veces los errores son temporales (como un micro-corte de internet al cargar los datos de los Pokémon).


?   Notas adicionales importantes:
*       Jerarquía: Si pones este archivo en app/error.tsx, capturará errores de toda la app. Si lo pones dentro de una carpeta específica como app/pokemon/error.tsx, solo capturará errores de esa sección.

*       Errores en el Layout: Ten en cuenta que error.tsx no captura errores que ocurran en el archivo layout.tsx del mismo nivel. Para capturar errores en el Layout raíz, necesitarías un archivo llamado global-error.tsx.
*/