"use client"

import { useState } from "react";
import { useAppSelector } from "../store";
import PokemonGrid from "./PokemonGrid";
import { SimplePokemon } from "../interface/simple-pokemon";

export default function FavoritePokemonsCliente() {

    const pokemons = useAppSelector(state => state.pokemons);
    const pokemonsArray = Object.values(pokemons);

    const [pokemonsState, setPokemons] = useState<SimplePokemon[]>(pokemonsArray)

    return (
        <>
            {pokemonsState.length > 0 ? (
                <PokemonGrid pokemons={pokemonsState} />
            ) : (
                <p className="my-10 text-center font-extrabold text-3xl">No hay Pokemons</p>
            )}
        </>

    )
}
