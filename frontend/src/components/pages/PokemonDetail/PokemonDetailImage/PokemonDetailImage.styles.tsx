import styled from "styled-components";

const PokemonDetailImageContainer = styled.div`
  width: 100%;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 20px;

  img {
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

const ChevronButton = styled.div<{ visible: boolean }>`
  z-index: 1;
  cursor: pointer;
  opacity: ${({ visible }) => (visible ? 1 : 0)};
`;

export { PokemonDetailImageContainer, ChevronButton };
