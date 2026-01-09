import Link from "next/link";
import Image from "next/image";
import { Pokemon } from "../interface/pokemon";

interface Props {
  pokemon: Pokemon;
}

// Función helper para obtener el color según el tipo
const getTypeColor = (type: string): string => {
  const colors: Record<string, string> = {
    normal: "bg-gray-400",
    fire: "bg-orange-500",
    water: "bg-blue-500",
    electric: "bg-yellow-400",
    grass: "bg-green-500",
    ice: "bg-cyan-400",
    fighting: "bg-red-600",
    poison: "bg-purple-500",
    ground: "bg-yellow-600",
    flying: "bg-indigo-400",
    psychic: "bg-pink-500",
    bug: "bg-lime-500",
    rock: "bg-yellow-700",
    ghost: "bg-purple-700",
    dragon: "bg-indigo-600",
    dark: "bg-gray-700",
    steel: "bg-gray-500",
    fairy: "bg-pink-400",
  };
  return colors[type.toLowerCase()] || "bg-gray-400";
};

// Función helper para obtener color de la estadística
const getStatColor = (statName: string): string => {
  const colors: Record<string, string> = {
    hp: "from-red-400 to-red-600",
    attack: "from-orange-400 to-orange-600",
    defense: "from-yellow-400 to-yellow-600",
    "special-attack": "from-blue-400 to-blue-600",
    "special-defense": "from-green-400 to-green-600",
    speed: "from-pink-400 to-pink-600",
  };
  return colors[statName] || "from-gray-400 to-gray-600";
};

export default function PokemonDetail({ pokemon }: Props) {
  const mainImage =
    pokemon.sprites.other?.["official-artwork"]?.front_default ||
    pokemon.sprites.front_default;

  const types = pokemon.types.map((t) => t.type.name);
  const mainType = types[0];

  // Estadísticas
  const stats = pokemon.stats;
  const totalStats = stats.reduce((acc, stat) => acc + stat.base_stat, 0);

  // Habilidades
  const abilities = pokemon.abilities
    .map((a) => ({
      name: a.ability.name,
      isHidden: a.is_hidden,
    }))
    .sort((a, b) => (a.isHidden ? 1 : -1));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Botón de regreso */}
        <Link
          href="/dashboard/pokemons"
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors mb-6 group"
        >
          <svg
            className="w-5 h-5 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="font-medium">Volver a la Pokédex</span>
        </Link>

        {/* Card principal */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden">
          {/* Header con gradiente según tipo */}
          <div
            className={`${getTypeColor(
              mainType
            )} bg-opacity-20 dark:bg-opacity-30 p-8 relative overflow-hidden`}
          >
            {/* Decoración de fondo */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white dark:bg-slate-700 rounded-full opacity-10 -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white dark:bg-slate-700 rounded-full opacity-10 -ml-24 -mb-24" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              {/* Imagen del Pokémon */}
              <div className="relative">
                <div className="w-64 h-64 bg-white dark:bg-slate-700 rounded-full shadow-xl flex items-center justify-center p-8 relative overflow-hidden">
                  {/* Efecto de brillo */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent opacity-20" />
                  {mainImage ? (
                    <Image
                      src={mainImage}
                      alt={pokemon.name}
                      width={256}
                      height={256}
                      className="w-full h-full object-contain relative z-10 drop-shadow-2xl hover:scale-110 transition-transform duration-300"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <svg
                        className="w-32 h-32"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                      </svg>
                    </div>
                  )}
                </div>
                {/* ID Badge */}
                <div className="absolute -bottom-3 -right-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full w-16 h-16 flex items-center justify-center font-bold text-lg shadow-lg">
                  #{pokemon.id}
                </div>
              </div>

              {/* Información básica */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-5xl font-black capitalize text-slate-900 dark:text-white mb-4 tracking-tight">
                  {pokemon.name}
                </h1>

                {/* Tipos */}
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                  {types.map((type) => (
                    <span
                      key={type}
                      className={`${getTypeColor(
                        type
                      )} text-white px-4 py-2 rounded-full font-semibold text-sm uppercase tracking-wide shadow-lg`}
                    >
                      {type}
                    </span>
                  ))}
                </div>

                {/* Medidas */}
                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto md:mx-0">
                  <div className="bg-white dark:bg-slate-700 rounded-xl p-4 shadow-md">
                    <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider mb-1">
                      Altura
                    </p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                      {(pokemon.height / 10).toFixed(1)} m
                    </p>
                  </div>
                  <div className="bg-white dark:bg-slate-700 rounded-xl p-4 shadow-md">
                    <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider mb-1">
                      Peso
                    </p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                      {(pokemon.weight / 10).toFixed(1)} kg
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="p-8 grid md:grid-cols-2 gap-8">
            {/* Estadísticas */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <svg
                  className="w-6 h-6 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                Estadísticas Base
              </h2>

              <div className="space-y-4">
                {stats.map((stat) => {
                  const percentage = Math.min(
                    100,
                    (stat.base_stat / 255) * 100
                  );
                  const statName = stat.stat.name;
                  const displayName = statName
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ");

                  return (
                    <div key={statName}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                          {displayName}
                        </span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {stat.base_stat}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${getStatColor(
                            statName
                          )} rounded-full transition-all duration-1000 shadow-lg`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}

                {/* Total */}
                <div className="pt-4 border-t-2 border-slate-200 dark:border-slate-700">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                      Total
                    </span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">
                      {totalStats}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Habilidades y detalles */}
            <div className="space-y-8">
              {/* Habilidades */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <svg
                    className="w-6 h-6 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  Habilidades
                </h2>

                <div className="space-y-3">
                  {abilities.map((ability, index) => (
                    <div
                      key={index}
                      className="bg-slate-100 dark:bg-slate-700 rounded-xl p-4 flex items-center justify-between group hover:shadow-lg transition-shadow"
                    >
                      <span className="font-medium text-slate-900 dark:text-white capitalize">
                        {ability.name.replace("-", " ")}
                      </span>
                      {ability.isHidden && (
                        <span className="bg-purple-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                          Oculta
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Información adicional */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <svg
                    className="w-6 h-6 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Información
                </h2>

                <div className="bg-slate-100 dark:bg-slate-700 rounded-xl p-6 space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-600">
                    <span className="text-slate-600 dark:text-slate-300">
                      Experiencia Base
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {pokemon.base_experience}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-600">
                    <span className="text-slate-600 dark:text-slate-300">
                      Orden Nacional
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {pokemon.order}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">
                      Especies
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white capitalize">
                      {pokemon.species.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
