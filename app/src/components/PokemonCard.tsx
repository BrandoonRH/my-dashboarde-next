"use client";
import { SimplePokemon } from "../interface/simple-pokemon"
import Link from "next/link"
import Image from "next/image"
import { IoHeart, IoHeartOutline } from "react-icons/io5"
import { useAppDispatch, useAppSelector } from "../store"
import { toggleFavorite } from "../store/pokemons/pokemons";

interface Props {
    pokemon: SimplePokemon
}

export default function PokemonCard({ pokemon }: Props) {

    const isFavorite = useAppSelector(state => !!state.pokemons[pokemon.id]);

    const dispath = useAppDispatch()

    const onToggle = (pokemon: SimplePokemon) => {
        dispath(toggleFavorite(pokemon))
    }


    return (
        <article className="relative max-w-xs bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 p-5 flex flex-col items-center text-center">
            {/* ID badge */}
            <span className="absolute top-4 left-4 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-full px-3 py-1">#{pokemon.id}</span>

            {/* Decorative circle */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-pink-300 rounded-full opacity-20 blur-md" aria-hidden />

            {/* Image */}
            <div className="w-36 h-36 bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-slate-700 dark:to-slate-800 rounded-full flex items-center justify-center mb-4 overflow-hidden">
                <Image
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`}
                    alt={pokemon.name}
                    width={120}
                    height={120}
                    priority={false}
                />
            </div>

            {/* Name */}
            <h3 className="text-lg font-semibold capitalize text-slate-900 dark:text-white mb-1">{pokemon.name}</h3>

            {/* Placeholder for extra info (can be extended) */}
            <p className="text-sm text-slate-500 dark:text-slate-300">A cute Pokémon card — puedes ampliar con tipos o acciones</p>
            <Link href={`/dashboard/pokemons/pokemon/${pokemon.id}`} className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors text-sm font-medium">
                Ver detalles
            </Link>
            <Link href={`/dashboard/pokemons/${pokemon.name}`} className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors text-sm font-medium">
                Ver detalles Name
            </Link>
            <div className="text-red-500 my-10">
                {
                    isFavorite ? (
                        <IoHeart />
                    ) : (

                        <IoHeartOutline />
                    )
                }
                <button onClick={() => onToggle(pokemon)} type="button" className="p-2 m-2 bg-blue-500 hover:bg-blue-600 transition-all duration-300 cursor-pointer text-white font-extrabold rounded-md">toggle</button>
            </div>
        </article>
    )
}
