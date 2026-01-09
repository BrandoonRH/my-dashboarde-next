import PokemonGrid from "@/app/src/components/PokemonGrid";
import { SimplePokemon } from "@/app/src/interface/simple-pokemon";
import { responseFake } from "@/data/Response.data";

async function getPokemons(limit: number, offset: number): Promise<SimplePokemon[]> {
    //const data: PokemonsReponse = await fetch(`https://pokeapi.co/api/v2/pokemon`).then(res => res.json())
    const pokemons = responseFake.results.map((pokemon) => ({
        id: pokemon.url.split('/').at(-2)!,
        name: pokemon.name,
        url: pokemon.url
    }))

    //throw new Error('Error al obtener los pokemons');
    return pokemons;
}
export default async function PokemonsPage() {

    const data = await getPokemons(20, 0);

    return (
        <div className="flex flex-col">
            <span>Listado de Pokemons <span>staticos</span></span>
            <PokemonGrid pokemons={data} />

        </div>
    )
}
