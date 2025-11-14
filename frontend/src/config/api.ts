// Get API URL based on current hostname
// This allows the app to work from any network location
// This function is called at runtime, not build time
export const getApiUrl = (): string => {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  const apiUrl = `${protocol}//${hostname}:5000`;

  return apiUrl;
};
