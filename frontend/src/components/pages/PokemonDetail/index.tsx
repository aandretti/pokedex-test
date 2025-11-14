import React, { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  BackgroundContainer,
  PokemonDetailContainer,
  PokemonDetailContent,
  PokemonStatBar,
  PokemonStatBarFill,
  PokemonStatLabel,
  PokemonStatLine,
  PokemonStatsContainer,
  PokemonStatValue,
  PokemonTypesContainer,
  TypePill,
} from "./PokemonDetail.styles";
import { PokeballIcon } from "../../../assets/icons";
import {
  PokemonSectionTitle,
  Separator,
} from "./AboutSection/AboutSection.styles";
import { theme } from "../../../theme";
import { usePokemon } from "../../../contexts/PokemonContext";
import fallbackImage from "../../../assets/images/fallback.png";
import { capitalizeName, formatStatValue } from "../../../utils/pokemon";
import PokemonDetailHeaderComponent from "./PokemonDetailHeader";
import AboutSection from "./AboutSection";
import PokemonDetailImage from "./PokemonDetailImage";

const PokemonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    pokemonDetail,
    loading,
    error,
    fetchPokemonById,
    pokemons,
    pagination,
    loadMorePokemons,
  } = usePokemon();
  const pendingNextNavigation = useRef<number | null>(null);

  useEffect(() => {
    if (id) {
      fetchPokemonById(parseInt(id));
    }
  }, [id, fetchPokemonById]);

  useEffect(() => {
    if (pendingNextNavigation.current !== null && pokemons.length > 0) {
      const targetIndex = pendingNextNavigation.current;
      if (pokemons[targetIndex]) {
        navigate(`/pokemon/${pokemons[targetIndex].id}`);
        pendingNextNavigation.current = null;
      }
    }
  }, [pokemons, navigate]);

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.src = fallbackImage;
  };

  const handleNextPokemon = async () => {
    if (!pokemonDetail || !id) return;

    const currentId = parseInt(id);
    const currentIndex = pokemons.findIndex((p) => p.id === currentId);

    if (currentIndex === -1) return;

    if (currentIndex < pokemons.length - 1) {
      navigate(`/pokemon/${pokemons[currentIndex + 1].id}`);
    } else if (pagination?.hasNext) {
      pendingNextNavigation.current = currentIndex + 1;
      await loadMorePokemons();
    }
  };

  const handlePreviousPokemon = () => {
    if (!pokemonDetail || !id) return;

    const currentId = parseInt(id);
    const currentIndex = pokemons.findIndex((p) => p.id === currentId);

    if (currentIndex === -1) return;

    if (currentIndex > 0) {
      navigate(`/pokemon/${pokemons[currentIndex - 1].id}`);
    }
  };

  const showNextChevron = () => {
    if (!pokemonDetail || !id || !pagination) return false;

    const currentId = parseInt(id);
    const currentIndex = pokemons.findIndex((p) => p.id === currentId);

    if (currentIndex === -1) return false;

    return currentIndex < pokemons.length - 1 || pagination.hasNext;
  };

  const showPreviousChevron = () => {
    if (!pokemonDetail || !id) return false;

    const currentId = parseInt(id);
    const currentIndex = pokemons.findIndex((p) => p.id === currentId);

    if (currentIndex === -1) return false;

    return currentIndex > 0;
  };

  if (loading) {
    return (
      <PokemonDetailContainer>
        <div>Loading...</div>
      </PokemonDetailContainer>
    );
  }

  if (error || !pokemonDetail) {
    return (
      <PokemonDetailContainer>
        <div>Error: {error || "Pokemon not found"}</div>
      </PokemonDetailContainer>
    );
  }

  const getPrimaryType = (): keyof typeof theme.colors.pokemonType => {
    if (!pokemonDetail || pokemonDetail.types.length === 0) {
      return "grass";
    }
    const type = pokemonDetail
      .types[0] as keyof typeof theme.colors.pokemonType;
    return type in theme.colors.pokemonType ? type : "grass";
  };

  const statLabels = ["HP", "ATK", "DEF", "SATK", "SDEF", "SPD"];
  const statKeys: (keyof typeof pokemonDetail.stats)[] = [
    "hp",
    "attack",
    "defense",
    "specialAttack",
    "specialDefense",
    "speed",
  ];

  const primaryType = getPrimaryType();

  return (
    <PokemonDetailContainer
      style={{ backgroundColor: theme.colors.pokemonType[primaryType] }}
    >
      <BackgroundContainer>
        <PokeballIcon
          width={208}
          height={208}
          fill={theme.colors.grayscale.white}
        />
      </BackgroundContainer>
      <PokemonDetailHeaderComponent
        name={pokemonDetail.name}
        id={pokemonDetail.id}
      />
      <PokemonDetailImage
        pokemonDetail={pokemonDetail}
        handlePreviousPokemon={handlePreviousPokemon}
        handleNextPokemon={handleNextPokemon}
        showPreviousChevron={showPreviousChevron}
        showNextChevron={showNextChevron}
        handleImageError={handleImageError}
      />
      <PokemonDetailContent>
        <PokemonTypesContainer>
          {pokemonDetail.types.map((type) => (
            <TypePill
              key={type}
              type={type as keyof typeof theme.colors.pokemonType}
            >
              {capitalizeName(type)}
            </TypePill>
          ))}
        </PokemonTypesContainer>
        <AboutSection pokemonDetail={pokemonDetail} primaryType={primaryType} />
        <PokemonSectionTitle color={theme.colors.pokemonType[primaryType]}>
          Base Stats
        </PokemonSectionTitle>
        <PokemonStatsContainer>
          {statLabels.map((label, index) => {
            const statKey = statKeys[index];
            const statValue = pokemonDetail.stats[statKey];
            return (
              <PokemonStatLine key={label}>
                <PokemonStatLabel color={theme.colors.pokemonType[primaryType]}>
                  {label}
                </PokemonStatLabel>
                <Separator />
                <PokemonStatValue>
                  {formatStatValue(statValue)}
                </PokemonStatValue>
                <PokemonStatBar color={theme.colors.pokemonType[primaryType]}>
                  <PokemonStatBarFill
                    value={statValue}
                    color={theme.colors.pokemonType[primaryType]}
                  />
                </PokemonStatBar>
              </PokemonStatLine>
            );
          })}
        </PokemonStatsContainer>
      </PokemonDetailContent>
    </PokemonDetailContainer>
  );
};

export default PokemonDetail;
