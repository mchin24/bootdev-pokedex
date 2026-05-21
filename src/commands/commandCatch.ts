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

        // Simulate catch success with a random chance based on the pokemon's base experience
        const catchResult = Math.floor(Math.random() * pokemonData.base_experience + 1);
        if (catchResult > pokemonData.base_experience * 0.5) {
            console.log(`${pokemonData.name} was caught!`);
            state.pokedex[pokemonData.name] = pokemonData;
        } else {
            console.log(`${pokemonData.name} escaped!`);
        }

    } catch (error) {
        console.log("Error: ", error);
    }
    return;
}  