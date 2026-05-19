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
        locationData = await state.pokeAPI.fetchLocation(location);
        console.log(locationData);
        return;
    } catch (error) {
        console.log("Error: ", error);
    }
}  