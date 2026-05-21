import { Pokemon } from "../pokemon.js";
import type { State } from "../state.js";

export async function commandCatch(state: State, ...args: string[]) {
    const targetPokemon = args[0];
    let pokemonData: Pokemon;

    if (!targetPokemon) {
        console.log("Which pokemon are you trying to catch?");
        return;
    }

    try {
        console.log(`Throwing a Pokeball at ${targetPokemon}...`);
        pokemonData = await state.pokeAPI.fetchPokemon(targetPokemon);

        console.log(`You caught a ${pokemonData.name}!`);
    } catch (error) {
        console.log("Error: ", error);
    }
    return;
}  