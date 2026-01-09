import { PokemonDataResponse } from "@/data/ResponsePokemon.data";

import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
    params: { id: string }
}
/* export const metadata: Metadata = {
    title: 'Detalle del Pokémon',
    description: 'Página con el detalle de un Pokémon específico',
} */
export async function generateMetadata({ params }: Props): Promise<Metadata> {

    const { id, name } = await getPokemon(params.id);
    return {
        title: `Detalle de Pokémon #${id}`,
        description: `Página con el detalle del Pokémon ${name}`,
    }
}

const getPokemon = async (id: string) => {
    //*ME DA ERROR AL HACER FETCH EN CON LA RED DEL TRABAJO
    /* const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
        cache: 'force-cache' //TODO: 'no-store' para datos siempre frescos
    }).then(res => res.json()); */
    try {
        // throw new Error("Simulated fetch error for testing Error Boundary"); //TODO: DESCOMENTAR SI QUIERES PROBAR EL ERROR NOTFOUND
        return PokemonDataResponse;
    } catch (error) {
        notFound();
    }
}

export default async function PokemonPage({ params }: Props) {
    const pokemon: any = await getPokemon(params.id);
    const artwork = pokemon.sprites?.other?.['official-artwork']?.front_default ?? pokemon.sprites?.front_default
    const types = pokemon.types ?? []
    const stats = pokemon.stats ?? []
    const abilities = (pokemon.abilities ?? []).map((a: any) => a.ability?.name)

    return (
        <main className="py-10 px-6 md:px-12">
            <div className="max-w-4xl mx-auto">

                {/* Back + id */}
                <div className="flex items-center gap-4 mb-6">
                    <Link href="/dashboard/pokemons" className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Volver
                    </Link>
                    <span className="ml-auto text-xs text-slate-400">#{pokemon.id}</span>
                </div>

                <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-lg p-6 md:p-8 grid md:grid-cols-3 gap-6 items-center">

                    n            {/* Artwork */}
                    <div className="md:col-span-1 flex items-center justify-center relative">
                        <div className="w-56 h-56 rounded-full bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center shadow-inner overflow-hidden transform transition-transform hover:scale-105">
                            {artwork ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={artwork} alt={pokemon.name} className="w-44 h-44 object-contain" />
                            ) : (
                                <div className="w-44 h-44 rounded-full bg-slate-200 dark:bg-slate-700" />
                            )}
                        </div>

                        n              <div className="absolute -right-6 -top-6 w-28 h-28 bg-indigo-100 dark:bg-indigo-900 rounded-full opacity-20 blur-xl" aria-hidden />
                    </div>

                    n            {/* Info */}
                    <div className="md:col-span-2">
                        <div className="flex items-start justify-between">
                            <div>
                                <h1 className="text-3xl font-extrabold capitalize text-slate-900 dark:text-white">{pokemon.name}</h1>

                                n                  <div className="mt-3 flex items-center gap-2">
                                    {types.map((t: any) => (
                                        <span key={t.type.name} className={`text-xs font-semibold px-3 py-1 rounded-full shadow-sm`}>{t.type.name}</span>
                                    ))}
                                </div>
                            </div>

                            n                <div className="text-right text-sm text-slate-500 dark:text-slate-400">
                                <div>Altura: <span className="font-medium text-slate-700 dark:text-slate-200">{pokemon.height / 10} m</span></div>
                                <div>Peso: <span className="font-medium text-slate-700 dark:text-slate-200">{pokemon.weight / 10} kg</span></div>
                            </div>
                        </div>

                        n              <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">Resumen rápido con estadísticas principales y habilidades. Puedes ampliar esta vista con movimientos o evoluciones.</p>

                        n              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Estadísticas</h3>
                                <div className="space-y-3">
                                    {stats.map((s: any) => {
                                        const pct = Math.min(100, Math.round(s.base_stat / 2))
                                        return (
                                            <div key={s.stat.name}>
                                                <div className="flex justify-between text-xs text-slate-500 mb-1">
                                                    <span className="capitalize">{s.stat.name}</span>
                                                    <span className="font-mono text-xs text-slate-600 dark:text-slate-300">{s.base_stat}</span>
                                                </div>
                                                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                                                    <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-indigo-500" style={{ width: `${pct}%` }} />
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            n                <div>
                                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Habilidades</h3>
                                <div className="flex flex-wrap gap-2">
                                    {abilities.map((a: any) => (
                                        <span key={a} className="text-xs bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-700 dark:text-slate-200">{a}</span>
                                    ))}
                                </div>

                                n                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-6 mb-2">Detalles</h3>
                                <ul className="text-sm text-slate-500 dark:text-slate-300 space-y-1">
                                    <li>Orden: <span className="font-medium text-slate-700 dark:text-slate-200">{pokemon.order}</span></li>
                                    <li>Experiencia base: <span className="font-medium">{pokemon.base_experience}</span></li>
                                    <li>Formas: <span className="font-medium">{(pokemon.forms ?? []).map((f: any) => f.name).join(', ')}</span></li>
                                </ul>
                            </div>
                        </div>

                        n            </div>
                </section>

            </div>
        </main>
    )
}
