import React from "react";

import { HomeContainer } from "./Home.styles";
import Header from "./Header";
import PokemonList from "./PokemonList";

const Home: React.FC = () => {
  return (
    <HomeContainer>
      <Header />
      <PokemonList />
    </HomeContainer>
  );
};

export default Home;
