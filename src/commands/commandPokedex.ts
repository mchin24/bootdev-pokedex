import { State } from "../state.js";

export async function commandPokedex(state: State) {
    try {
        console.log(`Your Pokedex:`);
        for(const pokemon in state.pokedex) {
            console.log(`- ${pokemon}`);
        }
    } catch (error) {
        console.log("Error: ", error);
    }
}