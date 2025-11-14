import React, { useEffect } from "react";

import { CloseIcon, PokeballIcon, SearchIcon } from "../../../../assets/icons";
import {
  HeaderContainer,
  LogoContainer,
  FiltersContainer,
  SearchInputContainer,
  SortInputContainer,
  ClearButton,
} from "./Header.styles";
import { theme } from "../../../../theme";
import SortPopover from "../SortPopover";
import { usePokemon } from "../../../../contexts/PokemonContext";

const Header: React.FC = () => {
  const {
    search,
    setSearch,
    searchPokemons,
    fetchPokemons,
    sortBy,
    sortPokemons,
  } = usePokemon();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (search.trim()) {
        searchPokemons(search);
      } else {
        fetchPokemons();
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [search, searchPokemons, fetchPokemons]);

  const handleClear = () => {
    setSearch("");
    fetchPokemons();
  };

  return (
    <HeaderContainer>
      <LogoContainer>
        <PokeballIcon
          fill={theme.colors.grayscale.white}
          width={24}
          height={24}
        />
        <h1>Pokédex</h1>
      </LogoContainer>
      <FiltersContainer>
        <SearchInputContainer>
          <SearchIcon fill={theme.colors.primary.main} width={16} height={16} />
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <ClearButton onClick={handleClear}>
              <CloseIcon
                fill={theme.colors.primary.main}
                width={16}
                height={16}
              />
            </ClearButton>
          )}
        </SearchInputContainer>
        <SortInputContainer>
          <SortPopover sortBy={sortBy} onSortChange={sortPokemons} />
        </SortInputContainer>
      </FiltersContainer>
    </HeaderContainer>
  );
};

export default Header;
