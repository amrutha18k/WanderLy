
async function getNearbyPlaces(latitude, longitude) {
    const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;

    const url = `https://api.geoapify.com/v2/places?categories=tourism.attraction&filter=circle:${longitude},${latitude},10000&bias=proximity:${longitude},${latitude}&limit=10&apiKey=${apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Unable to fetch nearby attractions');
    }

    const data = await response.json();

    return data.features
    .map((place) => place.properties)
    .filter((place) =>
        place.name &&
        place.categories?.includes('tourism.attraction')
    );
}

export default getNearbyPlaces;
