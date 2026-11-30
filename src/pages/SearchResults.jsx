import './SearchResults.css';
import { useLocation, Link } from 'react-router-dom';
import getDestinationImage from '../utils/getDestinationImage';
import { useEffect, useState } from 'react';

function SearchResults() {
    const location = useLocation();

    const results = location.state?.results || [];
    const query = location.state?.query || '';
    const [images, setImages] = useState({});

    useEffect(() => {
        async function loadImages() {
            for (const place of results) {
                try {
                    const imageUrl = await getDestinationImage(place);

                    setImages((prevImages) => ({
                        ...prevImages,
                        [place.place_id]: imageUrl
                    }));
                } catch (error) {
                    console.error('Image loading failed:', error);
                }
            }
        }

        loadImages();
    }, [results]);
    return (
        <>
        <main className="results-page">

            <div className="results-header">
                <h1>Exploring {query}</h1>
                <p>Find your next unforgettable experience.</p>
            </div>

            <div className="destination-grid">

                {results.length === 0 && (
                    <p>No destinations found. Try another search!</p>
                )}

                {results.map((place) => (
                    <Link
                        to={`/destination/${encodeURIComponent(place.place_id)}`}
                        state={{
                            destination: {
                                ...place,
                                image: images[place.place_id]
                            }
                        }}
                        className="destination-card"
                        key={place.place_id}
                    >
                        <img
                            src={images[place.place_id]}
                            alt={place.name || place.city || query}
                        />
                        <div className="destination-info">
                            <h2>{place.name || place.city || query}</h2>
                            <p>{place.country}</p>
                            <p>{place.formatted}</p>
                        </div>
                    </Link>
                ))}

            </div>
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


export default SearchResults;