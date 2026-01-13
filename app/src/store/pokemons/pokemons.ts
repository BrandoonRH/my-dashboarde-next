import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SimplePokemon } from "../../interface/simple-pokemon";

interface PokemonState {
  [key: string]: SimplePokemon;
}

/* const getInitialState = (): PokemonState => {
  return JSON.parse(localStorage.getItem("favorites-pokemons") ?? "{}");
}; */

const initialState: PokemonState = {
  /* ...getInitialState(), */
  /*  "1": { id: "1", name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
  "4": { id: "4", name: "charmander", url: "https://pokeapi.co/api/v2/pokemon/4/" }, */
};

const pokemonsSlice = createSlice({
  name: "pokemonsState",
  initialState,
  reducers: {
    /* toggleFavorite: (state, action: PayloadAction<SimplePokemon>) => {
      const pokemon = action.payload;
      const { id } = pokemon;
      if (!!state[id]) {
        delete state[id];
        //return;
      }else {

        state[id] = pokemon;
      }

      //!NO SE DEBE DE HACER, MALA PRÁCTICA
      localStorage.setItem('favorites-pokemons', JSON.stringify(state))
    }, */
    toggleFavorite: (state, action: PayloadAction<SimplePokemon>) => {
      const pokemon = action.payload;
      const { id } = pokemon;
      if (!!state[id]) {
        delete state[id];
        return;
      }

      state[id] = pokemon;
    },
  },
  
});

export const { toggleFavorite } = pokemonsSlice.actions;

export default pokemonsSlice.reducer;
