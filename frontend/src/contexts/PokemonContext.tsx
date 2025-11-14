import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import axios from "axios";
import { getApiUrl } from "../config/api";

axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export interface Pokemon {
  id: number;
  name: string;
  url: string;
  imageUrl: string;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PokemonDetail {
  id: number;
  name: string;
  imageUrl: string;
  types: string[];
  weight: number;
  height: number;
  abilities: string[];
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  description: string;
}

export type SortBy = "number" | "name";

interface PokemonContextType {
  pokemons: Pokemon[];
  pokemonDetail: PokemonDetail | null;
  loading: boolean;
  error: string | null;
  pagination: PaginationInfo | null;
  sortBy: SortBy;
  search: string;
  setSearch: (search: string) => void;
  fetchPokemons: (page?: number, limit?: number) => Promise<void>;
  loadMorePokemons: () => Promise<void>;
  searchPokemons: (query: string) => Promise<void>;
  fetchPokemonById: (id: number) => Promise<void>;
  sortPokemons: (sortBy: SortBy) => Promise<void>;
}

const PokemonContext = createContext<PokemonContextType | undefined>(undefined);

export const usePokemon = () => {
  const context = useContext(PokemonContext);
  if (!context) {
    throw new Error("usePokemon must be used within a PokemonProvider");
  }
  return context;
};

interface PokemonProviderProps {
  children: ReactNode;
}

export const PokemonProvider: React.FC<PokemonProviderProps> = ({
  children,
}) => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [pokemonDetail, setPokemonDetail] = useState<PokemonDetail | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [sortBy, setSortBy] = useState<SortBy>("number");
  const [search, setSearch] = useState<string>("");

  const fetchPokemons = useCallback(
    async (page: number = 1, limit: number = 21) => {
      setLoading(true);
      setError(null);

      try {
        const apiUrl = getApiUrl();
        const response = await axios.get(`${apiUrl}/api/pokemons`, {
          params: { page, limit, sortBy },
        });

        setPokemons(response.data.data);
        setPagination(response.data.pagination);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch pokemons");
        console.error("Error fetching pokemons:", err);
      } finally {
        setLoading(false);
      }
    },
    [sortBy]
  );

  const loadMorePokemons = useCallback(async () => {
    if (!pagination || !pagination.hasNext || loading) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const apiUrl = getApiUrl();
      const nextPage = pagination.page + 1;
      const response = await axios.get(`${apiUrl}/api/pokemons`, {
        params: { page: nextPage, limit: pagination.limit, sortBy },
      });

      setPokemons((prev) => [...prev, ...response.data.data]);
      setPagination(response.data.pagination);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load more pokemons");
      console.error("Error loading more pokemons:", err);
    } finally {
      setLoading(false);
    }
  }, [pagination, loading, sortBy]);

  const searchPokemons = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        await fetchPokemons();
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const apiUrl = getApiUrl();
        const response = await axios.get(`${apiUrl}/api/pokemons`, {
          params: { page: 1, limit: 10000, sortBy },
        });

        const filtered = response.data.data.filter((pokemon: Pokemon) =>
          pokemon.name.toLowerCase().includes(query.toLowerCase())
        );

        setPokemons(filtered);
        setPagination({
          page: 1,
          limit: filtered.length,
          total: filtered.length,
          totalPages: 1,
          hasNext: false,
          hasPrevious: false,
        });
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to search pokemons");
        console.error("Error searching pokemons:", err);
      } finally {
        setLoading(false);
      }
    },
    [fetchPokemons, sortBy]
  );

  const fetchPokemonById = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);

    try {
      const apiUrl = getApiUrl();
      const response = await axios.get(`${apiUrl}/api/pokemons/${id}`);

      setPokemonDetail(response.data);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Failed to fetch pokemon details"
      );
      console.error("Error fetching pokemon details:", err);
      setPokemonDetail(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const sortPokemons = useCallback(
    async (newSortBy: SortBy) => {
      setSortBy(newSortBy);
      if (pagination) {
        await fetchPokemons(1, pagination.limit);
      } else {
        await fetchPokemons();
      }
    },
    [pagination, fetchPokemons]
  );

  const value: PokemonContextType = {
    pokemons,
    pokemonDetail,
    loading,
    error,
    pagination,
    sortBy,
    search,
    setSearch,
    fetchPokemons,
    loadMorePokemons,
    searchPokemons,
    fetchPokemonById,
    sortPokemons,
  };

  return (
    <PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>
  );
};
