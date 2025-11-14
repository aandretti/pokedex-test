import styled from "styled-components";

const PokemonSectionTitle = styled.div`
  display: flex;
  width: 100%;
  justify-content: center;
  color: ${({ color }) => color};
  ${({ theme }) => theme.typography.header.subtitle1};
`;

const PokemonInfoContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 48px;
`;

const PokemonInfoItem = styled.div<{ nopadding?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  padding: ${({ nopadding }) => (nopadding ? "0" : "8px 0")};
  ${({ theme }) => theme.typography.body.body3};
`;

const PokemonInfoItemContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 100%;
  justify-content: space-between;
`;

const PokemonInfoLabel = styled.div`
  ${({ theme }) => theme.typography.body.caption};
  color: ${({ theme }) => theme.colors.grayscale.medium};
`;

const PokemonDescriptionContainer = styled.div`
  ${({ theme }) => theme.typography.body.body3};
  min-height: 60px;
  display: flex;
  align-items: center;
`;

const Separator = styled.div`
  width: 1px;
  height: 100%;
  background-color: ${({ theme }) => theme.colors.grayscale.light};
`;

export {
  PokemonSectionTitle,
  PokemonInfoContainer,
  PokemonInfoItem,
  PokemonInfoItemContainer,
  PokemonInfoLabel,
  PokemonDescriptionContainer,
  Separator,
};
