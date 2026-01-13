/* import { Action, Dispatch, MiddlewareAPI } from "@reduxjs/toolkit";
import { RootState } from "..";

export const localStorageMiddleware = (state: MiddlewareAPI) => {
    return (next : Dispatch) => (action: Action) => {
        next(action)
        if(action.type === 'pokemons/toggleFavorite'){
            const {pokemons} = state.getState() as RootState
             localStorage.setItem('favorites-pokemons', JSON.stringify(pokemons))
             return; 
        }
    }
} */

import { Action, Middleware } from "@reduxjs/toolkit";
import { RootState } from "..";

// 1. Usamos el tipo 'Middleware' en lugar de tipar los argumentos manualmente
export const localStorageMiddleware: Middleware =
  (state) => (next) => (action) => {
    next(action);

    // 2. TypeScript necesita saber que 'action' es un objeto con 'type'
    // Hacemos un casting seguro o desestructuración
    const { type } = action as Action;

    if (type === "pokemons/toggleFavorite") {
      // Hacemos el casting del estado para tener autocompletado
      const { pokemons } = state.getState() as RootState;

      localStorage.setItem("favorites-pokemons", JSON.stringify(pokemons));
      return;
    }
  };
