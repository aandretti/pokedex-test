import React from "react";
import { WeightIcon, RulerIcon } from "../../../../assets/icons";
import { theme } from "../../../../theme";
import { capitalizeName, formatNumber } from "../../../../utils/pokemon";
import { PokemonDetail } from "../../../../contexts/PokemonContext";
import {
  PokemonSectionTitle,
  PokemonInfoContainer,
  PokemonInfoItem,
  PokemonInfoItemContainer,
  PokemonInfoLabel,
  PokemonDescriptionContainer,
  Separator,
} from "./AboutSection.styles";

interface AboutSectionProps {
  pokemonDetail: PokemonDetail;
  primaryType: keyof typeof theme.colors.pokemonType;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  pokemonDetail,
  primaryType,
}) => {
  return (
    <>
      <PokemonSectionTitle color={theme.colors.pokemonType[primaryType]}>
        About
      </PokemonSectionTitle>
      <PokemonInfoContainer>
        <PokemonInfoItemContainer>
          <PokemonInfoItem>
            <WeightIcon width={16} height={16} />{" "}
            {formatNumber(pokemonDetail.weight)} kg
          </PokemonInfoItem>
          <PokemonInfoLabel>Weight</PokemonInfoLabel>
        </PokemonInfoItemContainer>
        <Separator />
        <PokemonInfoItemContainer>
          <PokemonInfoItem>
            <RulerIcon width={16} height={16} rotate={90} />{" "}
            {formatNumber(pokemonDetail.height)} m
          </PokemonInfoItem>
          <PokemonInfoLabel>Height</PokemonInfoLabel>
        </PokemonInfoItemContainer>
        <Separator />
        <PokemonInfoItemContainer>
          <PokemonInfoItem nopadding>
            {pokemonDetail.abilities.map((ability, index) => (
              <React.Fragment key={ability}>
                {capitalizeName(ability)}
                {index < pokemonDetail.abilities.length - 1 && <br />}
              </React.Fragment>
            ))}
          </PokemonInfoItem>
          <PokemonInfoLabel>Moves</PokemonInfoLabel>
        </PokemonInfoItemContainer>
      </PokemonInfoContainer>
      <PokemonDescriptionContainer>
        {pokemonDetail.description}
      </PokemonDescriptionContainer>
    </>
  );
};

export default AboutSection;
