import { Pokemon } from "./pokemon.js";
import { State } from "./state.js";

export function addToPokedex(state: State, pokemon: Pokemon) {
    state.pokedex[pokemon.name] = pokemon;
}