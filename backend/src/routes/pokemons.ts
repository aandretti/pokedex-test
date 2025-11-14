import express, { Request, Response } from "express";
import axios from "axios";

const router = express.Router();

const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2";

interface PokemonListItem {
  name: string;
  url: string;
}

interface PokeAPIResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

// GET /api/pokemons - Get paginated list of pokemons
router.get("/", async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 21;
    const sortBy = (req.query.sortBy as string) || "number"; // "number" or "name"

    // Fetch all pokemons from PokeAPI (we need all to sort properly)
    const response = await axios.get<PokeAPIResponse>(
      `${POKEAPI_BASE_URL}/pokemon`,
      {
        params: {
          offset: 0,
          limit: 10000,
        },
      }
    );

    // Extract pokemon IDs from URLs and format the response
    let pokemons = response.data.results.map((pokemon) => {
      const urlParts = pokemon.url.split("/");
      const id = parseInt(urlParts[urlParts.length - 2]);

      return {
        id,
        name: pokemon.name,
        url: pokemon.url,
        imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      };
    });

    // Sort pokemons based on sortBy parameter
    if (sortBy === "name") {
      pokemons.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      pokemons.sort((a, b) => a.id - b.id);
    }

    // Calculate pagination
    const total = pokemons.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedPokemons = pokemons.slice(offset, offset + limit);

    res.json({
      data: paginatedPokemons,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    });
  } catch (error: any) {
    console.error("Error fetching pokemons:", error);
    res.status(500).json({
      message: "Failed to fetch pokemons",
      error: error.message,
    });
  }
});

// GET /api/pokemons/:id - Get detailed information about a specific pokemon
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "Invalid pokemon ID",
      });
    }

    // Fetch pokemon details from PokeAPI
    const pokemonResponse = await axios.get(
      `${POKEAPI_BASE_URL}/pokemon/${id}`
    );
    const pokemon = pokemonResponse.data;

    // Use the species URL from the pokemon response to get the flavor text
    const speciesUrl = pokemon.species.url;
    const speciesResponse = await axios.get(speciesUrl);
    const species = speciesResponse.data;

    const types = pokemon.types.map((type: any) => type.type.name);

    const abilities = pokemon.abilities
      .slice(0, 2)
      .map((ability: any) => ability.ability.name);

    const flavorTextEntry = species.flavor_text_entries.find(
      (entry: any) => entry.language.name === "en"
    );
    const description = flavorTextEntry
      ? flavorTextEntry.flavor_text.replace(/\f/g, " ").replace(/\n/g, " ")
      : "";

    // Format response
    const response = {
      id: pokemon.id,
      name: pokemon.name,
      imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      types,
      weight: pokemon.weight / 10, // Convert from hectograms to kg
      height: pokemon.height / 10, // Convert from decimeters to meters
      abilities,
      stats: {
        hp: pokemon.stats[0].base_stat,
        attack: pokemon.stats[1].base_stat,
        defense: pokemon.stats[2].base_stat,
        specialAttack: pokemon.stats[3].base_stat,
        specialDefense: pokemon.stats[4].base_stat,
        speed: pokemon.stats[5].base_stat,
      },
      description,
    };

    res.json(response);
  } catch (error: any) {
    console.error("Error fetching pokemon details:", error);
    if (error.response?.status === 404) {
      return res.status(404).json({
        message: "Pokemon not found",
      });
    }
    res.status(500).json({
      message: "Failed to fetch pokemon details",
      error: error.message,
    });
  }
});

export default router;
