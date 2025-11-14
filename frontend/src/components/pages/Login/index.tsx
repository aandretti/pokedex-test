import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LoginContainer,
  LoginCard,
  LoginTitle,
  LoginSubtitle,
  LoginForm,
  ErrorMessage,
  FormGroup,
  LoginButton,
} from "./Login.styles";
import { useAuth } from "../../../contexts/AuthContext";

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login, loading, error, isAuthenticated } = useAuth();

  // Redirect to home if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/home", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login(username, password);
      navigate("/home");
    } catch (err) {
      // Error is handled by AuthContext
    }
  };

  return (
    <LoginContainer>
      <LoginCard>
        <LoginTitle>Welcome to Pokédex</LoginTitle>
        <LoginSubtitle>Please sign in to continue</LoginSubtitle>
        <LoginForm onSubmit={handleSubmit}>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          <FormGroup>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
            />
          </FormGroup>
          <FormGroup>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </FormGroup>
          <LoginButton type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </LoginButton>
        </LoginForm>
      </LoginCard>
    </LoginContainer>
  );
};

export default Login;
