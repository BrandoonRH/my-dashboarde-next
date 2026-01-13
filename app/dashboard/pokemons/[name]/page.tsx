import PokemonDetail from "@/app/src/components/PokemonDetail";
import { Pokemon } from "@/app/src/interface/pokemon";
import { PokemonsReponse } from "@/app/src/interface/pokemons-response";
import { PokemonDataResponse } from "@/data/ResponsePokemon.data";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: { name: string };
}

export async function generateStaticParams() {
  /* const data: PokemonsReponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${50}&offset=${0}`
  ).then((res) => res.json()); */
  /* const pokemons = data.results.map((pokemon) => ({
    name: pokemon.name,
  })); */
  
  return PokemonDataResponse;
}

const getPokemonDataByName = async (name: string): Promise<Pokemon> => {
  try {
    return await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`).then(
      (res) => res.json()
    );
  } catch (error) {
    notFound();
  }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, name } = await getPokemonDataByName(params.name);

  return {
    title: `Pokémon #${name}`, // <title> en el HTML
    description: `Página con el detalle del Pokémon ${name}`, // <meta name="description">
  };
}

export default async function PokemonNamePage({ params }: Props) {
  const pokemonData: Pokemon = await getPokemonDataByName(params.name);
  return <PokemonDetail pokemon={pokemonData} />;
}
