import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/pages/Login";
import Home from "./components/pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";
import { ThemeProvider } from "styled-components";
import theme from "./theme";
import PokemonDetail from "./components/pages/PokemonDetail";
import { PokemonProvider } from "./contexts/PokemonContext";
import { AuthProvider } from "./contexts/AuthContext";

const App: React.FC = () => {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <AuthProvider>
          <PokemonProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/home"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/pokemon/:id"
                element={
                  <ProtectedRoute>
                    <PokemonDetail />
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Navigate to="/login" replace />} />
            </Routes>
          </PokemonProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
