import { ShallowLocations, Location } from "../pokemon.js";
import type { State } from "../state.js";

export async function commandExplore(state: State, ...args: string[]) {
    const location = args[0];
    let locationData: Location;

    if (!location) {
        console.log("Please provide a location name.");
        return;
    }

    try {
        console.log(`Exploring ${location}...`);
        locationData = await state.pokeAPI.fetchLocation(location);

        console.log(`Pokemon found:`);
        for(let i = 0; i < locationData.encounters.length; i++) {
            console.log(`- ${locationData.encounters[i].pokemon.name}`);
        }
    } catch (error) {
        console.log("Error: ", error);
    }
    return;
}  