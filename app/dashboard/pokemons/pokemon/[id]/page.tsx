import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: { id: string };
}

// ============================================================================
// 🎯 SSG: STATIC SITE GENERATION - ¿QUÉ ES Y CÓMO FUNCIONA?
// ============================================================================

/*
  SSG (Static Site Generation) es una técnica donde Next.js genera páginas HTML
  en TIEMPO DE BUILD (cuando ejecutas `npm run build`), NO en tiempo de request.
  
  VENTAJAS:
  ✅ Páginas super rápidas (HTML pre-renderizado)
  ✅ Mejor SEO (contenido disponible inmediatamente)
  ✅ Menor carga en el servidor (no se ejecuta código en cada request)
  ✅ Ideal para contenido que no cambia frecuentemente
  
  EN EL BUILD:
  Cuando se ejecuta `npm run build`, se muestra algo así en la consola:
  - ● /dashboard/pokemons/pokemon/[id]     390 B    87.9 kB
  - ├ /dashboard/pokemons/pokemon/1
  - ├ /dashboard/pokemons/pokemon/2
  - ├ /dashboard/pokemons/pokemon/3
  - └ [+47 more paths]
  
  Esto significa que Next.js generó 50 páginas HTML estáticas (pokemon/1 hasta pokemon/50)
  Cada una ya tiene su HTML completo, listo para servir instantáneamente.
*/

// ============================================================================
// 🔧 generateStaticParams() - LA FUNCIÓN CLAVE DEL SSG
// ============================================================================

/*
  Esta función le dice a Next.js: "Oye, genera estas páginas en tiempo de build"
  
  ¿CUÁNDO SE EJECUTA?
  - Durante `npm run build` (NO en desarrollo ni en producción)
  - Next.js llama a esta función y por cada objeto retornado, genera una página
  
  ¿QUÉ RETORNA?
  - Un array de objetos con los parámetros dinámicos de la ruta
  - En tu caso: [{ id: "1" }, { id: "2" }, ..., { id: "50" }]
*/

export async function generateStaticParams() {
  // Creamos un array con números del 1 al 50
  // Array.from({ length: 50 }) crea un array vacío de 50 posiciones
  // El segundo parámetro es una función que mapea cada índice
  const staticPokemons = Array.from({ length: 50 }, (_, i) => `${i + 1}`);
  // Resultado: ["1", "2", "3", ..., "50"]
  
  // Mapeamos cada ID al formato que Next.js espera
  // Next.js necesita objetos con la estructura { [nombreDelParametro]: valor }
  // Como tu ruta es [id], retornas { id: "1" }, { id: "2" }, etc.
  return staticPokemons.map((id) => ({ id }));
  
  /*
    RESULTADO FINAL:
    [
      { id: "1" },
      { id: "2" },
      { id: "3" },
      ...
      { id: "50" }
    ]
    
    Next.js tomará cada objeto y:
    1. Llamará a getPokemon("1") → Generará /pokemon/1
    2. Llamará a getPokemon("2") → Generará /pokemon/2
    3. Y así hasta el 50...
    
    TODO ESTO EN TIEMPO DE BUILD, creando 50 archivos HTML estáticos
  */
}

// ============================================================================
// 📝 generateMetadata() - METADATA ESTÁTICA POR PÁGINA
// ============================================================================

/*
  Esta función genera los meta tags <title> y <description> de cada página
  También se ejecuta en TIEMPO DE BUILD para páginas estáticas
  
  Next.js la llama automáticamente para cada ID generado por generateStaticParams()
*/

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Obtiene los datos del Pokémon para generar metadata personalizada
  const { id, name } = await getPokemon(params.id);
  
  return {
    title: `Detalle de Pokémon #${id}`,           // <title> en el HTML
    description: `Página con el detalle del Pokémon ${name}`, // <meta name="description">
  };
  
  /*
    EJEMPLO DE HTML GENERADO:
    <head>
      <title>Detalle de Pokémon #25</title>
      <meta name="description" content="Página con el detalle del Pokémon pikachu">
    </head>
    
    ¡Cada página tiene su metadata única, todo generado en build time!
  */
}

// ============================================================================
// 🌐 getPokemon() - FETCH DE DATOS EN BUILD TIME
// ============================================================================

/*
  Esta función obtiene los datos del Pokémon desde la API
  
  ¿CUÁNDO SE EJECUTA?
  - Durante `npm run build` (para las 50 páginas estáticas)
  - En desarrollo (cada vez que visitas la página)
  - En producción, solo si visitas un ID que NO fue pre-generado (ej: /pokemon/999)
*/

const getPokemon = async (id: string) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    // -----------------------------------------------------------------------
    // 📌 OPCIONES DE CACHE Y REVALIDACIÓN
    // -----------------------------------------------------------------------
    
    // OPCIÓN 1: cache: "force-cache" (por defecto en App Router)
    // Cachea la respuesta para siempre, ideal para datos que nunca cambian
    // cache: "force-cache",
    
    // OPCIÓN 2: cache: "no-store"
    // NO cachea, hace fetch en cada request (convierte la página en dinámica)
    // cache: "no-store",
    
    // OPCIÓN 3: next.revalidate (ISR - Incremental Static Regeneration)
    // Regenera la página estática cada X segundos cuando hay requests
    next: { revalidate: 60 * 60 * 30 * 6 }, // 6 meses en segundos
    
    /*
      ¿QUÉ HACE revalidate?
      - La página se genera estáticamente en build
      - Después de 6 meses, si alguien visita la página:
        1. Se sirve la versión "vieja" (instantáneamente)
        2. En segundo plano, se regenera con datos frescos
        3. La siguiente visita verá la versión actualizada
      
      Esto se llama ISR (Incremental Static Regeneration)
      Combina lo mejor de estático y dinámico:
      ✅ Velocidad de páginas estáticas
      ✅ Contenido que puede actualizarse sin hacer rebuild
    */
  }).then((res) => res.json());
  
  try {
    return res;
  } catch (error) {
    // Si falla, muestra la página 404 de Next.js
    notFound();
  }
};

// ============================================================================
// 🎨 COMPONENTE DE LA PÁGINA - SE EJECUTA EN BUILD TIME
// ============================================================================

export default async function PokemonPage({ params }: Props) {
  /*
    Este componente se ejecuta 50 veces durante el build:
    
    Build time:
    → PokemonPage({ params: { id: "1" } })  → Genera /pokemon/1.html
    → PokemonPage({ params: { id: "2" } })  → Genera /pokemon/2.html
    → ...
    → PokemonPage({ params: { id: "50" } }) → Genera /pokemon/50.html
    
    Resultado: 50 archivos HTML completos, listos para servir
  */
  
  // Obtiene los datos del Pokémon
  const pokemon: any = await getPokemon(params.id);
  
  // Extrae los datos que necesitas
  const artwork =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ??
    pokemon.sprites?.front_default;
  const types = pokemon.types ?? [];
  const stats = pokemon.stats ?? [];
  const abilities = (pokemon.abilities ?? []).map((a: any) => a.ability?.name);

  // El JSX que renderiza la página (este HTML se genera en build time)
  return (
    <main className="py-10 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Back + id */}
        <div className="flex items-center gap-4 mb-6">
          <Link
            href="/dashboard/pokemons"
            className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-300 flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Volver
          </Link>
          <span className="ml-auto text-xs text-slate-400">#{pokemon.id}</span>
        </div>

        <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-lg p-6 md:p-8 grid md:grid-cols-3 gap-6 items-center">
          {/* Artwork */}
          <div className="md:col-span-1 flex items-center justify-center relative">
            <div className="w-56 h-56 rounded-full bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center shadow-inner overflow-hidden transform transition-transform hover:scale-105">
              {artwork ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={artwork}
                  alt={pokemon.name}
                  className="w-44 h-44 object-contain"
                />
              ) : (
                <div className="w-44 h-44 rounded-full bg-slate-200 dark:bg-slate-700" />
              )}
            </div>
            <div
              className="absolute -right-6 -top-6 w-28 h-28 bg-indigo-100 dark:bg-indigo-900 rounded-full opacity-20 blur-xl"
              aria-hidden
            />
          </div>

          {/* Info */}
          <div className="md:col-span-2">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-extrabold capitalize text-slate-900 dark:text-white">
                  {pokemon.name}
                </h1>
                <div className="mt-3 flex items-center gap-2">
                  {types.map((t: any) => (
                    <span
                      key={t.type.name}
                      className={`text-xs font-semibold px-3 py-1 rounded-full shadow-sm`}
                    >
                      {t.type.name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right text-sm text-slate-500 dark:text-slate-400">
                <div>
                  Altura:{" "}
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {pokemon.height / 10} m
                  </span>
                </div>
                <div>
                  Peso:{" "}
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {pokemon.weight / 10} kg
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
              Resumen rápido con estadísticas principales y habilidades. Puedes
              ampliar esta vista con movimientos o evoluciones.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                  Estadísticas
                </h3>
                <div className="space-y-3">
                  {stats.map((s: any) => {
                    const pct = Math.min(100, Math.round(s.base_stat / 2));
                    return (
                      <div key={s.stat.name}>
                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                          <span className="capitalize">{s.stat.name}</span>
                          <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                            {s.base_stat}
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-indigo-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                  Habilidades
                </h3>
                <div className="flex flex-wrap gap-2">
                  {abilities.map((a: any) => (
                    <span
                      key={a}
                      className="text-xs bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-700 dark:text-slate-200"
                    >
                      {a}
                    </span>
                  ))}
                </div>

                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-6 mb-2">
                  Detalles
                </h3>
                <ul className="text-sm text-slate-500 dark:text-slate-300 space-y-1">
                  <li>
                    Orden:{" "}
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {pokemon.order}
                    </span>
                  </li>
                  <li>
                    Experiencia base:{" "}
                    <span className="font-medium">
                      {pokemon.base_experience}
                    </span>
                  </li>
                  <li>
                    Formas:{" "}
                    <span className="font-medium">
                      {(pokemon.forms ?? []).map((f: any) => f.name).join(", ")}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

// ============================================================================
// 📊 LO QUE VISTE EN LA CONSOLA DEL BUILD
// ============================================================================

/*
  Cuando ejecutaste `npm run build`, viste esto:

  ✓ Generating static pages (58/58)
  
  Route (app)                                  Size     First Load JS
  ┌ ○ /                                       380 B          80.9 kB
  ├ ○ /_not-found                             0 B                0 B
  ├ ○ /dashboard/counter                      3.86 kB        84.4 kB
  ├ ○ /dashboard/main                         138 B          80.7 kB
  ├ ○ /dashboard/pokemons                     184 B          92.8 kB
  ├ ● /dashboard/pokemons/pokemon/[id]        390 B          87.9 kB
  │   ├ /dashboard/pokemons/pokemon/1
  │   ├ /dashboard/pokemons/pokemon/2
  │   ├ /dashboard/pokemons/pokemon/3
  │   └ [+47 more paths]
  
  LEYENDA:
  ○ (Static)  = Página estática sin parámetros dinámicos
  ● (SSG)     = Página con parámetros dinámicos generada estáticamente
  
  LA MAGIA:
  El símbolo ● indica que Next.js usó generateStaticParams() para crear
  50 páginas HTML estáticas en tiempo de build.
  
  "[+47 more paths]" significa que hay 47 páginas más además de las 3 mostradas.
  Total: 3 mostradas + 47 ocultas = 50 páginas
  
  ESTRUCTURA DE ARCHIVOS GENERADOS:
  .next/server/app/dashboard/pokemons/pokemon/
  ├── 1.html          ← HTML estático pre-renderizado
  ├── 2.html
  ├── 3.html
  ├── ...
  └── 50.html
  
  CUANDO UN USUARIO VISITA /pokemon/25:
  1. El servidor sirve 25.html directamente (instantáneo ⚡)
  2. NO hay procesamiento del servidor
  3. NO hay fetch en tiempo real
  4. Solo envía el HTML que ya estaba generado
  
  CUANDO UN USUARIO VISITA /pokemon/999 (NO PRE-GENERADO):
  1. Next.js hace SSR (Server-Side Rendering) on-demand
  2. Llama a getPokemon("999") en el servidor
  3. Genera el HTML y lo envía
  4. Opcionalmente, cachea el resultado para futuras visitas
*/

// ============================================================================
// 🎓 CONCEPTOS CLAVE PARA RECORDAR
// ============================================================================

/*
  SSG (Static Site Generation):
  - Páginas se generan en BUILD TIME
  - Resultado: archivos HTML estáticos
  - Ultra rápido, excelente para SEO
  
  generateStaticParams():
  - Define QUÉ páginas generar
  - Se ejecuta durante `npm run build`
  - Retorna array de parámetros: [{ id: "1" }, { id: "2" }, ...]
  
  ISR (Incremental Static Regeneration):
  - SSG + revalidación periódica
  - Usa: next: { revalidate: segundos }
  - Actualiza páginas sin rebuild completo
  
  ¿CUÁNDO USAR SSG?
  ✅ Blogs, documentación
  ✅ Páginas de productos (ecommerce)
  ✅ Landing pages
  ✅ Contenido que no cambia con frecuencia
  
  ¿CUÁNDO NO USAR SSG?
  ❌ Contenido personalizado por usuario
  ❌ Datos que cambian constantemente
  ❌ Aplicaciones con millones de páginas dinámicas
*/