
import { useParams, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import getWeather from '../services/weather';
import './DestinationDetails.css';
import getNearbyPlaces from '../services/places';
import getDestinationImage from '../utils/getDestinationImage';

function DestinationDetails() {
    const { id } = useParams();
    const location = useLocation();
    const [placeImages, setPlaceImages] = useState({});
    const destination = location.state?.destination;
    const [weather, setWeather] = useState(null);
    const [weatherLoading, setWeatherLoading] = useState(true);
    const [places, setPlaces] = useState([]);
    const [placesLoading, setPlacesLoading] = useState(true);
    useEffect(() => {
        async function loadWeather() {
            try {
                const data = await getWeather(
                    destination.lat,
                    destination.lon
                );

                setWeather(data.current);
            } catch (error) {
                console.error('Weather loading failed:', error);
            } finally {
                setWeatherLoading(false);
            }
        }

        if (destination?.lat && destination?.lon) {
            loadWeather();
        } else {
            setWeatherLoading(false);
        }
    }, [destination]);
    useEffect(() => {
        async function loadPlaces() {
            try {
                const results = await getNearbyPlaces(
                    destination.lat,
                    destination.lon
                );

                setPlaces(results);
                console.log("Nearby attractions:", results);
            } catch (error) {
                console.error('Places loading failed:', error);
            } finally {
                setPlacesLoading(false);
            }
        }

        if (destination?.lat && destination?.lon) {
            loadPlaces();
        } else {
            setPlacesLoading(false);
        }
    }, [destination]);
    useEffect(() => {
        async function loadAttractionImages() {
            for (const place of places) {
                try {
                    const imageUrl = await getDestinationImage(place);

                    setPlaceImages((prevImages) => ({
                        ...prevImages,
                        [place.place_id]: imageUrl
                    }));
                } catch (error) {
                    console.error('Attraction image loading failed:', error);
                }
            }
        }

        if (places.length > 0) {
            loadAttractionImages();
        }
    }, [places]);
    const [savedIds, setSavedIds] = useState(() => {
        const savedDestinations = JSON.parse(
            localStorage.getItem('savedDestinations')
        ) || [];

        return savedDestinations.map((place) => place.place_id);
    });

    if (!destination || destination.place_id !== id) {
        return <h1>Destination not found! Please search again.</h1>;
    }

    const isSaved = savedIds.includes(destination.place_id);

    const name = destination.name || destination.city || 'Unknown destination';
    const country = destination.country || '';
    const description = destination.formatted || `${name}, ${country}`;

    function handleSave() {
        if (isSaved) {
            return;
        }

        const savedDestinations = JSON.parse(
            localStorage.getItem('savedDestinations')
        ) || [];

        savedDestinations.push(destination);

        localStorage.setItem(
            'savedDestinations',
            JSON.stringify(savedDestinations)
        );

        setSavedIds((prevIds) => [
            ...prevIds,
            destination.place_id
        ]);
    }
    function getWeatherDescription(code) {
        if (code === 0) return 'Clear sky ☀️';
        if ([1, 2].includes(code)) return 'Partly cloudy 🌤️';
        if (code === 3) return 'Overcast ☁️';
        if ([45, 48].includes(code)) return 'Foggy 🌫️';
        if ([51, 53, 55, 61, 63, 65].includes(code)) return 'Rainy 🌧️';
        if ([71, 73, 75].includes(code)) return 'Snowy ❄️';
        if ([95, 96, 99].includes(code)) return 'Thunderstorm ⛈️';

        return 'Weather unavailable';
    }
    return (
        <>
        <main className="destination-details">

            <section className="destination-hero">

                {destination.image && (
                    <img
                        src={destination.image}
                        alt={name}
                    />
                )}

                <div className="destination-hero-content">
                    <p>{country}</p>

                    <h1>{name}</h1>

                    <p>{description}</p>

                    <button
                        className="save-button"
                        onClick={handleSave}
                    >
                        {isSaved
                            ? '♥ Saved to My Trips'
                            : '♡ Add to My Trips'}
                    </button>
                </div>

            </section>

            <section className="destination-about">
                <h2>About {name}</h2>
                <p>{description}</p>
                {weatherLoading && <p>Loading weather...</p>}

                {weather && (
                    <section className="weather-section">
                        <h2>Weather in {name}</h2>

                        <div className="weather-card">
                            <p>{getWeatherDescription(weather.weather_code)}</p>
                            <h3>{weather.temperature_2m}°C</h3>
                            <p>Current temperature</p>

                            <p>Humidity: {weather.relative_humidity_2m}%</p>

                            <p>Wind speed: {weather.wind_speed_10m} km/h</p>
                        </div>
                    </section>
                )}
            </section>
            <section className="nearby-section">
                <h2>Explore Nearby</h2>
                <p>Places worth discovering around {name}.</p>

                {placesLoading && <p>Finding nearby attractions...</p>}

                {!placesLoading && places.length === 0 && (
                    <p>No nearby attractions found.</p>
                )}

                <div className="nearby-grid">
                    {places.map((place) => (
                        <a
                            className="nearby-card"
                            key={place.place_id}
                            href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lon}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {placeImages[place.place_id] && (
                                <img
                                    src={placeImages[place.place_id]}
                                    alt={place.name}
                                />
                            )}

                            <h3>{place.name}</h3>
                            <p>{place.formatted}</p>
                            <span>
                                {(place.distance / 1000).toFixed(1)} km away
                            </span>
                        </a>
                    ))}
                </div>
            </section>
        </main>
        <footer className="footer">
            <div className="footer-content">
                <h2>WanderLy.</h2>
                <p>Discover places. Collect moments. Make memories.</p>
            </div>

            <div className="footer-bottom">
                <p>Designed by Amrutha Sai.</p>
                <p>Made for the love of travelling ♡</p>
            </div>
        </footer>
        </>
    );
}

export default DestinationDetails;
