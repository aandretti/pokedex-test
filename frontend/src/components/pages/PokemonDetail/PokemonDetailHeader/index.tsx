import React from "react";
import { useNavigate } from "react-router-dom";

import { BackIcon } from "../../../../assets/icons";
import { theme } from "../../../../theme";
import { capitalizeName, formatPokemonNumber } from "../../../../utils/pokemon";
import {
  PokemonDetailHeaderContainer,
  BackIconWrapper,
  PokemonName,
  PokemonNumber,
} from "./PokemonDetailHeader.styles";

interface PokemonDetailHeaderProps {
  name: string;
  id: number;
}

const PokemonDetailHeader: React.FC<PokemonDetailHeaderProps> = ({
  name,
  id,
}) => {
  const navigate = useNavigate();

  return (
    <PokemonDetailHeaderContainer>
      <BackIconWrapper onClick={() => navigate("/home")}>
        <BackIcon width={32} height={32} fill={theme.colors.grayscale.white} />
      </BackIconWrapper>
      <PokemonName>{capitalizeName(name)}</PokemonName>
      <PokemonNumber>{formatPokemonNumber(id)}</PokemonNumber>
    </PokemonDetailHeaderContainer>
  );
};

export default PokemonDetailHeader;
