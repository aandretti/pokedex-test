import styled from "styled-components";

const PokemonDetailHeaderContainer = styled.div`
  display: flex;
  padding: 20px 20px 24px;
  align-items: center;
  gap: 8px;
  z-index: 1;
  position: relative;
  height: 72px;
`;

const BackIconWrapper = styled.div`
  display: flex;
  cursor: pointer;
`;

const PokemonName = styled.div`
  ${({ theme }) => theme.typography.header.headline};
  color: ${({ theme }) => theme.colors.grayscale.white};
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const PokemonNumber = styled.div`
  ${({ theme }) => theme.typography.header.subtitle2};
  color: ${({ theme }) => theme.colors.grayscale.white};
`;

export {
  PokemonDetailHeaderContainer,
  BackIconWrapper,
  PokemonName,
  PokemonNumber,
};
