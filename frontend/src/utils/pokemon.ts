/**
 * Utility functions for Pokemon data formatting and manipulation
 */

/**
 * Formats a Pokemon ID as a padded number with # prefix
 * @param id - The Pokemon ID
 * @returns Formatted string like "#001", "#042", "#150"
 */
export const formatPokemonNumber = (id: number): string => {
  return `#${String(id).padStart(3, "0")}`;
};

/**
 * Capitalizes the first letter of a string
 * @param name - The string to capitalize
 * @returns String with first letter capitalized
 */
export const capitalizeName = (name: string): string => {
  return name.charAt(0).toUpperCase() + name.slice(1);
};

/**
 * Formats a number with comma as decimal separator
 * @param number - Number to format
 * @returns Formatted string like "6,9"
 */
export const formatNumber = (number: number): string => {
  return number.toFixed(1).replace(".", ",");
};

/**
 * Formats a stat value as a 3-digit padded string
 * @param value - The stat value
 * @returns Formatted string like "045", "100", "150"
 */
export const formatStatValue = (value: number): string => {
  return String(value).padStart(3, "0");
};
