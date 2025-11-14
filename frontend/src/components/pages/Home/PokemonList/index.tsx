import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  CardContainer,
  CardName,
  CardNameText,
  CardNumber,
  ListContainer,
  LoadingSentinel,
} from "./PokemonList.styles";
import { usePokemon } from "../../../../contexts/PokemonContext";
import fallbackImage from "../../../../assets/images/fallback.png";
import { formatPokemonNumber, capitalizeName } from "../../../../utils/pokemon";

const PokemonList: React.FC = () => {
  const navigate = useNavigate();
  const {
    pokemons,
    loading,
    error,
    fetchPokemons,
    loadMorePokemons,
    pagination,
  } = usePokemon();
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchPokemons();
  }, [fetchPokemons]);

  // Load more pokemons when the user scrolls to the bottom of the list
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && pagination?.hasNext && !loading) {
          loadMorePokemons();
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0.1,
      }
    );

    observer.observe(sentinel);

    return () => {
      if (sentinel) {
        observer.unobserve(sentinel);
      }
    };
  }, [pagination, loading, loadMorePokemons]);

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.src = fallbackImage;
  };

  if (error && pokemons.length === 0) {
    return <ListContainer>Error: {error}</ListContainer>;
  }

  return (
    <ListContainer>
      {pokemons.map((pokemon) => (
        <CardContainer
          key={pokemon.id}
          onClick={() => navigate(`/pokemon/${pokemon.id}`)}
        >
          <CardNumber>{formatPokemonNumber(pokemon.id)}</CardNumber>
          <img
            src={pokemon.imageUrl}
            alt={pokemon.name}
            onError={handleImageError}
          />
          <CardName>
            <CardNameText>{capitalizeName(pokemon.name)}</CardNameText>
          </CardName>
        </CardContainer>
      ))}
      {pagination?.hasNext && (
        <LoadingSentinel ref={sentinelRef}>
          {loading && "Loading more..."}
        </LoadingSentinel>
      )}
    </ListContainer>
  );
};

export default PokemonList;
