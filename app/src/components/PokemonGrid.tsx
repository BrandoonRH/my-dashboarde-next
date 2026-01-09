import React from 'react'
import { SimplePokemon } from '../interface/simple-pokemon'
import Image from 'next/image'
import PokemonCard from './PokemonCard'
interface Props {
    pokemons: SimplePokemon[]
}
export default function PokemonGrid({ pokemons }: Props) {
    return (

        <div className="flex flex-wrap gap-10 items-center justify-center">
            {pokemons.map(pokemon => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
        </div>
    )
}
