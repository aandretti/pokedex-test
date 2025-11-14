/**
 * Color palette for the Pokedex application
 * All colors should be defined here for consistency across the app
 */

export const colors = {
  primary: {
    main: "#DC0A2D",
  },
  secondary: {
    main: "#f093fb",
    dark: "#f5576c",
    light: "#f5a9ff",
  },
  grayscale: {
    white: "#ffffff",
    black: "#000000",
    background: "#efefef",
    dark: "#1d1d1d",
    medium: "#666666",
    light: "#e0e0e0",
  },
  pokemonType: {
    bug: "#A7B723",
    dark: "#75574C",
    dragon: "#7037FF",
    electric: "#F9CF30",
    fairy: "#E69EAC",
    fighting: "#C12239",
    fire: "#F57D31",
    flying: "#A891EC",
    ghost: "#70559B",
    normal: "#AAA67F",
    grass: "#74CB48",
    ground: "#DEC16B",
    ice: "#9AD6DF",
    poison: "#A43E9E",
    psychic: "#FB5584",
    rock: "#B69E31",
    steel: "#B7B9D0",
    water: "#6493EB",
  },
  success: {
    main: "#10b981",
    light: "#34d399",
    dark: "#059669",
  },
  error: {
    main: "#ef4444",
    light: "#f87171",
    dark: "#dc2626",
  },
  warning: {
    main: "#f59e0b",
    light: "#fbbf24",
    dark: "#d97706",
  },
  info: {
    main: "#3b82f6",
    light: "#60a5fa",
    dark: "#2563eb",
  },
  background: {
    primary: "#ffffff",
    secondary: "#f9fafb",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  text: {
    primary: "#111827",
    secondary: "#6b7280",
    disabled: "#9ca3af",
    inverse: "#ffffff",
  },
} as const;

export type Colors = typeof colors;
