import styled from "styled-components";

const LoginContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.primary.main};
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const LoginCard = styled.div`
  background-color: ${({ theme }) => theme.colors.grayscale.white};
  box-shadow: ${({ theme }) => theme.elevation.dropShadow["2dp"]};
  border-radius: 8px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const LoginTitle = styled.h1`
  ${({ theme }) => theme.typography.header.headline};
  color: ${({ theme }) => theme.colors.grayscale.dark};
  text-align: center;
  margin: 0;
`;

const LoginSubtitle = styled.p`
  ${({ theme }) => theme.typography.body.body3};
  color: ${({ theme }) => theme.colors.grayscale.medium};
  text-align: center;
  margin: 0;
`;

const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ErrorMessage = styled.div`
  ${({ theme }) => theme.typography.body.body3};
  background-color: ${({ theme }) => theme.colors.error.light};
  color: ${({ theme }) => theme.colors.grayscale.white};
  padding: 12px;
  border-radius: 8px;
  text-align: center;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    ${({ theme }) => theme.typography.header.subtitle1};
    color: ${({ theme }) => theme.colors.grayscale.dark};
  }

  input {
    ${({ theme }) => theme.typography.body.body3};
    background-color: ${({ theme }) => theme.colors.grayscale.background};
    color: ${({ theme }) => theme.colors.grayscale.dark};
    box-shadow: ${({ theme }) => theme.elevation.innerShadow};
    border: none;
    border-radius: 8px;
    padding: 12px 16px;
    transition: box-shadow 0.2s;

    &:focus {
      box-shadow: ${({ theme }) => theme.elevation.dropShadow["2dp"]};
      outline: none;
    }

    &::placeholder {
      color: ${({ theme }) => theme.colors.grayscale.medium};
    }
  }
`;

const LoginButton = styled.button`
  ${({ theme }) => theme.typography.header.subtitle1};
  background-color: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.grayscale.white};
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 8px;

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.primary.main};
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export {
  LoginContainer,
  LoginCard,
  LoginTitle,
  LoginSubtitle,
  LoginForm,
  ErrorMessage,
  FormGroup,
  LoginButton,
};
