import { State } from "../state.js";

export async function commandInspect(state: State, ...args: string[]) {
    const pokemonName = args[0];

    if (!pokemonName) {
        console.log("Which pokemon do you want to inspect?");
        return;
    }

    try {
        const pokemon = state.pokedex[pokemonName];
        if (!pokemon) {
            console.log(`you have not caught that pokemon`);
            return;
        }

        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log(`Stats:`);
        console.log(`  -hp: ${pokemon.stats.hp}`);
        console.log(`  -attack: ${pokemon.stats.attack}`);
        console.log(`  -defense: ${pokemon.stats.defense}`);
        console.log(`  -special-attack: ${pokemon.stats.special_attack}`);
        console.log(`  -special-defense: ${pokemon.stats.special_defense}`);
        console.log(`  -speed: ${pokemon.stats.speed}`);
        console.log(`Types:`);
        for(let i = 0; i < pokemon.types.length; i++) {
            console.log(`  -${pokemon.types[i]}`);
        }
    } catch (error) {
        console.log("Error: ", error);
    }
}