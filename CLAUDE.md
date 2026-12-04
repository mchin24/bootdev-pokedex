# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run build       # Compile TypeScript to dist/
npm run start       # Run the compiled app
npm run dev         # Build + run in one step
npm test            # Run all tests with vitest
npx vitest --run repl.test  # Run a single test file
```

TypeScript sources are in `src/`, compiled output goes to `dist/`. The project uses ES modules (`"type": "module"`), so all imports use `.js` extensions even for `.ts` source files (e.g., `import { foo } from "./bar.js"`).

## Architecture

This is a CLI Pokédex REPL backed by [PokéAPI](https://pokeapi.co/api/v2).

**Entry point:** `src/main.ts` initializes `State` via `initState()` and passes it to `startREPL()`.

**State (`src/state.ts`):** A single mutable `State` object is threaded through every command callback. It holds the readline interface, the `PokeAPI` instance, and pagination cursors (`nextLocationsURL`, `prevLocationsURL`).

**Command system (`src/commands/`):**
- `commands.ts` — registry that maps command name strings to `CLICommand` objects (`{ name, description, callback }`)
- Each command is its own file (e.g., `commandMap.ts`). Adding a new command means creating a file, exporting an `async (state: State) => Promise<void>` function, and registering it in `commands.ts`.

**API layer (`src/pokemon.ts`):** `PokeAPI` class wraps PokéAPI calls. Each method checks the `Cache` before fetching and stores results after (`fetchLocations`, `fetchLocation`, `fetchPokemon`).

**Cache (`src/pokecache.ts`):** `Cache` is a generic TTL cache backed by a `Map`. It runs a periodic reap loop to evict expired entries. Call `stopReapLoop()` in tests to avoid open handles.
