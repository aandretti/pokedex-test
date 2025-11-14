import styled from "styled-components";

const HeaderContainer = styled.div`
  padding: 12px 12px 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const LogoContainer = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;

  h1 {
    color: ${({ theme }) => theme.colors.grayscale.white};
    ${({ theme }) => theme.typography.header.headline};
  }
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 16px;
`;

const SearchInputContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.grayscale.white};
  box-shadow: ${({ theme }) => theme.elevation.innerShadow};
  border-radius: 16px;
  height: 32px;
  padding: 8px 12px;
  display: flex;
  width: 100%;
  gap: 8px;
  transition: box-shadow 0.2s;

  &:focus-within {
    box-shadow: ${({ theme }) => theme.elevation.dropShadow["2dp"]};
  }

  input {
    ${({ theme }) => theme.typography.body.body3};
    width: 100%;
  }
`;

const ClearButton = styled.div`
  display: flex;
`;

const SortInputContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.grayscale.white};
  box-shadow: ${({ theme }) => theme.elevation.innerShadow};
  padding: 8px;
  height: 32px;
  border-radius: 16px;
  display: flex;
`;

export {
  HeaderContainer,
  LogoContainer,
  FiltersContainer,
  SearchInputContainer,
  SortInputContainer,
  ClearButton,
};
