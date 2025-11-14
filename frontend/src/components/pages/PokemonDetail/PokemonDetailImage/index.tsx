import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../../../../assets/icons";
import { theme } from "../../../../theme";
import { PokemonDetail } from "../../../../contexts/PokemonContext";
import {
  PokemonDetailImageContainer,
  ChevronButton,
} from "./PokemonDetailImage.styles";

interface PokemonDetailImageProps {
  pokemonDetail: PokemonDetail;
  handlePreviousPokemon: () => void;
  handleNextPokemon: () => void;
  showPreviousChevron: () => boolean;
  showNextChevron: () => boolean;
  handleImageError: (e: React.SyntheticEvent<HTMLImageElement, Event>) => void;
}

const PokemonDetailImage: React.FC<PokemonDetailImageProps> = ({
  pokemonDetail,
  handlePreviousPokemon,
  handleNextPokemon,
  showPreviousChevron,
  showNextChevron,
  handleImageError,
}) => {
  return (
    <PokemonDetailImageContainer>
      <ChevronButton
        visible={showPreviousChevron()}
        onClick={handlePreviousPokemon}
      >
        <ChevronLeftIcon
          width={24}
          height={24}
          fill={theme.colors.grayscale.white}
        />
      </ChevronButton>
      <img
        src={pokemonDetail.imageUrl}
        alt={pokemonDetail.name}
        onError={handleImageError}
      />
      <ChevronButton visible={showNextChevron()} onClick={handleNextPokemon}>
        <ChevronRightIcon
          width={24}
          height={24}
          fill={theme.colors.grayscale.white}
        />
      </ChevronButton>
    </PokemonDetailImageContainer>
  );
};

export default PokemonDetailImage;
