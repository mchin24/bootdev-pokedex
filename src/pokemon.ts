import { StatementSync } from "node:sqlite";
import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private pokeCache = new Cache(3000 * 60); // 3 min cache

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area/?offset=0&limit=20`;
    // check cache first
    const cacheEntry = this.pokeCache.get<ShallowLocations>(url);
    if(cacheEntry) {
      console.log("Cache hit for locations");
      return cacheEntry;
    }

    const resp = await fetch(url);
    if (!resp.ok) {
      console.log(`${PokeAPI.baseURL}/location-area/}`);
      throw new Error(`Failed to fetch locations: ${resp.status} ${resp.statusText}`);
    }
    const data: ShallowLocations = await resp.json();

    // cache results for next time
    this.pokeCache.add(url, data);
  
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    // check cache first
    const cacheEntry = this.pokeCache.get<Location>(locationName);
    if(cacheEntry) {
      return cacheEntry;
    }

    const resp = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);
    if (!resp.ok) {
      throw new Error(`Failed to fetch location: ${resp.status} ${resp.statusText}`);
    }

    const data = await resp.json();
    let  encounters: PokemonEncounter[] = [];
    for(let i = 0; i < data.pokemon_encounters.length; i++) {
      encounters.push({ pokemon: { name: data.pokemon_encounters[i].pokemon.name, url: data.pokemon_encounters[i].pokemon.url } });
    }

    const location: Location = {id: data.id, name: data.name, encounters: encounters};


    // cache results for next time
    this.pokeCache.add(locationName, location);
    return location;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    // Check cache first
    const cacheEntry = this.pokeCache.get<Pokemon>(pokemonName);
    if(cacheEntry) {
      return cacheEntry;
    }

    const resp = await fetch(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);
    if (!resp.ok) {
      throw new Error(`Failed to fetch pokemon: ${resp.status} ${resp.statusText}`);
    }

    const data = await resp.json();
    const pokemon: Pokemon = { 
      name: data.name, 
      id: data.id, 
      base_experience: data.base_experience,
      height: data.height,
      weight: data.weight,
      stats: {
        hp: data.stats.find((s: any) => s.stat.name === "hp")?.base_stat || 0,
        attack: data.stats.find((s: any) => s.stat.name === "attack")?.base_stat || 0,
        defense: data.stats.find((s: any) => s.stat.name === "defense")?.base_stat || 0,
        special_attack: data.stats.find((s: any) => s.stat.name === "special-attack")?.base_stat || 0,
        special_defense: data.stats.find((s: any) => s.stat.name === "special-defense")?.base_stat || 0,
        speed: data.stats.find((s: any) => s.stat.name === "speed")?.base_stat || 0
      },
      types: data.types.map((t: any) => t.type.name)
    };

    // cache the result
    this.pokeCache.add(pokemonName, pokemon);
    return pokemon;
  }
}

export type ShallowLocations = {
  "count": number,
  "next": string | null,
  "previous": string | null,
  "results": Location[]
};

export type Location = {
  "id": number,
  "name": string,
  "encounters": PokemonEncounter[]
};

export type PokemonEncounter = {
  pokemon: {
    name: string,
    url: string
  }
}

export type Pokemon = {
  id: number,
  name: string,
  base_experience: number
  height: number,
  weight: number
  stats: {
    hp: number,
    attack: number,
    defense: number,
    special_attack: number,
    special_defense: number,
    speed: number 
  },
  types: string[]
}