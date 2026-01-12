import PokemonGrid from "@/app/src/components/PokemonGrid";
import { PokemonsReponse } from "@/app/src/interface/pokemons-response";
import { SimplePokemon } from "@/app/src/interface/simple-pokemon";
import { responseFake } from "@/data/Response.data";

async function getPokemons(limit= 50, offset = 0): Promise<SimplePokemon[]> {
    //const data: PokemonsReponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`).then(res => res.json())
    const pokemons = responseFake.results.map((pokemon) => ({
        id: pokemon.url.split('/').at(-2)!,
        name: pokemon.name,
        url: pokemon.url
    }))

    //throw new Error('Error al obtener los pokemons');
    return pokemons;
}
export default async function PokemonsPage() {

    const data = await getPokemons();

    return (
        <div className="flex flex-col">
            <p className="text-2xl text-center my-10 font-bold">Listado de Pokemons Favoritos <span className="text-blue-500">estáticos</span></p>
            <PokemonGrid pokemons={data} />

        </div>
    )
}
