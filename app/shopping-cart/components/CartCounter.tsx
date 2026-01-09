// ⚛️ CLIENT COMPONENT
// ------------------------------------------------------------
// Aquí sí necesitamos interactividad (useState),
// por lo tanto este componente DEBE ser cliente.
//
// 🧠 Por eso colocamos "use client" arriba del archivo.
// Esto permite usar hooks, eventos y estado.
"use client"

import { useState } from "react"

// 🧩 Recibimos una prop opcional "value"
// Si no llega nada → usamos 0 como valor inicial
export default function CartCounter({ value }: { value?: number }) {
    // 🔢 Estado del contador
    // value ?? 0   → operador nullish
    // si value existe → inicia con ese valor
    // si no → inicia en 0
    const [counter, setCounter] = useState(value ?? 0)

    // ➕ Incrementa el contador
    const handleAdd = () => {
        setCounter((prev) => prev + 1)
    }

    // ➖ Decrementa el contador
    const handleSubtract = () => {
        setCounter((prev) => prev - 1)
    }

    return (
        <div className="space-y-8">
            {/* Counter Display */}
            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-slate-700/50">
                    <div className="text-center">
                        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Cantidad Actual</p>
                        {/* 🧮 Mostrando el valor actual */}
                        <div className="text-8xl font-bold bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                            {counter}
                        </div>
                        <p className="text-slate-500 text-sm mt-2">{counter === 1 ? "producto" : "productos"}</p>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-2 gap-4">
                {/* 🎯 Eventos de click → solo posibles en Client Components */}

                {/* Subtract Button */}
                <button
                    onClick={handleSubtract}
                    className="group relative bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-6 px-8 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-red-500/25 hover:shadow-red-500/40"
                >
                    <div className="flex items-center justify-center gap-3">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" />
                        </svg>
                        <span className="text-xl">Quitar</span>
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-white/0 group-hover:bg-white/10 transition-colors"></div>
                </button>

                {/* Add Button */}
                <button
                    onClick={handleAdd}
                    className="group relative bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-6 px-8 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40"
                >
                    <div className="flex items-center justify-center gap-3">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="text-xl">Agregar</span>
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-white/0 group-hover:bg-white/10 transition-colors"></div>
                </button>
            </div>

            {/* Explanation Cards */}
            <div className="grid md:grid-cols-2 gap-4 mt-8">
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-purple-500/20 rounded-lg flex-shrink-0">
                            <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    fillRule="evenodd"
                                    d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-1">useState Hook</h4>
                            <p className="text-slate-400 text-sm">
                                El hook <code className="text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded">useState</code> permite
                                mantener y actualizar el estado del contador de forma reactiva
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg flex-shrink-0">
                            <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-1">Event Handlers</h4>
                            <p className="text-slate-400 text-sm">
                                Los eventos <code className="text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">onClick</code> solo
                                funcionan en Client Components para manejar interacciones
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Props Info */}
            <div className="bg-gradient-to-r from-slate-800/50 to-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-emerald-500/20 rounded-lg flex-shrink-0">
                        <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div className="flex-1">
                        <h4 className="text-white font-semibold mb-2">Comunicación entre componentes</h4>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            El Server Component (página) pasa el valor inicial{" "}
                            <code className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">{value}</code> como prop al
                            Client Component. Usamos el operador nullish{" "}
                            <code className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">??</code> para establecer 0
                            como valor por defecto si no se proporciona ningún valor.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* 
🧠 Explicación corta del concepto aprendido

*   metadata solo funciona en Server Components
*   useState solo funciona en Client Components
*   No podemos tener ambas cosas juntas en el mismo archivo si eso obliga a volverlo client
?   Por eso:
    *   Página = Server Component
    *   Lógica interactiva = Client Component separado 
*/
