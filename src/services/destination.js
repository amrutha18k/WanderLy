async function searchDestinations(query) {
    const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;

    const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(query)}&format=json&limit=10&apiKey=${apiKey}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Unable to find destinations');
    }

    const data = await response.json();

    return data.results;
}

export default searchDestinations;