import FavoritePokemonsCliente from "@/app/src/components/FavoritePokemonsCliente";

export default function FavoritesPage() {

  return (
    <div className="flex flex-col">
      <p className="text-2xl text-center my-10 font-bold">
        Listado de Pokemons <span className="text-blue-500">Global State</span>
      </p>
      <span>Página en el servidor, componente aparte en el cliente, quien es el que consume el state</span>

      <FavoritePokemonsCliente />

    </div>
  );
}
