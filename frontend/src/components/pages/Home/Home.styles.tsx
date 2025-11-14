import styled from "styled-components";

const HomeContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.primary.main};
  padding: 4px;
  height: 100vh;
  display: flex;
  flex-direction: column;
`;

export { HomeContainer };
