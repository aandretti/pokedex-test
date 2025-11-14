import { styled } from "styled-components";
import { theme } from "../../../theme";

const PokemonDetailContainer = styled.div`
  padding: 4px;
  background-color: ${({ theme }) => theme.colors.pokemonType.grass};
  height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;
`;

const BackgroundContainer = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 208px;
  display: flex;
  height: 208px;
  opacity: 0.1;
`;

const PokemonDetailContent = styled.div`
  background-color: ${({ theme }) => theme.colors.grayscale.white};
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.elevation.innerShadow};
  height: 100%;
  padding: 56px 20px 20px;
  margin-top: -56px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
`;

const PokemonTypesContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: center;
  gap: 16px;
`;

const TypePill = styled.div<{ type: keyof typeof theme.colors.pokemonType }>`
  background-color: ${({ theme, type }) => theme.colors.pokemonType[type]};
  color: ${({ theme }) => theme.colors.grayscale.white};
  padding: 2px 8px;
  border-radius: 10px;
  ${({ theme }) => theme.typography.header.subtitle3};
`;

const PokemonStatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
`;

const PokemonStatLine = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`;

const PokemonStatLabel = styled.div`
  ${({ theme }) => theme.typography.header.subtitle3};
  color: ${({ color }) => color};
  text-align: right;
  min-width: 31px;
`;

const PokemonStatValue = styled.div`
  ${({ theme }) => theme.typography.body.body3};
  min-width: 23px;
  text-align: right;
`;

const PokemonStatBar = styled.div`
  width: 233px;
  height: 4px;
  background-color: ${({ color }) => color}33;
  border-radius: 4px;
`;

const PokemonStatBarFill = styled.div<{ value: number }>`
  width: ${({ value }) => value}px;
  height: 4px;
  background-color: ${({ color }) => color};
  border-radius: 4px;
`;

export {
  PokemonDetailContainer,
  BackgroundContainer,
  PokemonDetailContent,
  PokemonTypesContainer,
  TypePill,
  PokemonStatsContainer,
  PokemonStatLine,
  PokemonStatLabel,
  PokemonStatValue,
  PokemonStatBar,
  PokemonStatBarFill,
};
