async function getDestinationImage(place) {
    const query = `${place.name || place.city} ${place.country}`;

    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json&origin=*`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Unable to fetch destination image');
    }

    const data = await response.json();

    const pages = data.query?.pages;

    if (!pages) {
        return null;
    }

    const firstImage = Object.values(pages)[0];

    return firstImage.imageinfo?.[0]?.thumburl || null;
}

export default getDestinationImage;