import { commandHelp } from "./commandHelp.js";
import { commandExit } from "./commandExit.js";
import { commandMap, commandMapb } from "./commandMap.js";
import { commandExplore } from "./commandExplore.js";
import { commandCatch } from "./commandCatch.js";
import { commandInspect } from "./commandInspect.js";
import { commandPokedex } from "./commandPokedex.js";

import type { CLICommand } from "../state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays a list ofthe next 20 Pokemon locations.",
      callback: commandMap
    },
    mapb: {
      name: "mapb",
      description: "Displays a list of the previous 20 Pokemon locations.",
      callback: commandMapb
    },
    explore: {
      name: "explore",
      description: "Displays a list of the Pokemon within the given location.",
      callback: commandExplore
    },
    catch: {
      name: "catch",
      description: "Catches a pokemon and adds it to your pokedex.",
      callback: commandCatch
    },
    inspect: {
      name: "inspect",
      description: "Displays detailed information about a pokemon in your pokedex.",
      callback: commandInspect
    },
    pokedex: {
      name: "pokedex",
      description: "Displays a list of all the Pokemon you've caught.",
      callback: commandPokedex
    }
  };
}

