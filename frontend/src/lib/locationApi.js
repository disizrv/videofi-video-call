// Simple location autocomplete using OpenStreetMap Nominatim API
export async function fetchLocationSuggestions(query) {
  if (!query) return [];
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  // Return top 5 suggestions with display_name
  return data.slice(0, 5).map(item => ({
    label: item.display_name,
    lat: item.lat,
    lon: item.lon
  }));
}
