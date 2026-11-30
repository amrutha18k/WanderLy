
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './MyTrips.css';

function MyTrips() {
    const [savedDestinations, setSavedDestinations] = useState(() => {
        return JSON.parse(
            localStorage.getItem('savedDestinations')
        ) || [];
    });

    function handleRemove(id) {
        const updatedDestinations = savedDestinations.filter(
            (place) => place.place_id !== id
        );

        localStorage.setItem(
            'savedDestinations',
            JSON.stringify(updatedDestinations)
        );

        setSavedDestinations(updatedDestinations);
    }

    return (
        <>
            <main className="my-trips-page">

                <div className="my-trips-header">
                    <h1>My Trips</h1>
                    <p>Your saved destinations, all in one place.</p>
                </div>

                <div className="my-trips-grid">

                    {savedDestinations.length === 0 && (
                        <div className="empty-trips">
                            <h2>No saved destinations yet!</h2>
                            <p>
                                Start exploring and save places
                                you'd love to visit.
                            </p>
                            <Link to="/">Explore destinations</Link>
                        </div>
                    )}

                    {savedDestinations.map((place) => {
                        const name =
                            place.name ||
                            place.city ||
                            'Unknown destination';

                        return (
                            <div
                                className="my-trip-card"
                                key={place.place_id}
                            >
                                <Link
                                    to={`/destination/${encodeURIComponent(place.place_id)}`}
                                    state={{ destination: place }}
                                    className="my-trip-link"
                                >
                                    {place.image && (
                                        <img
                                            src={place.image}
                                            alt={name}
                                        />
                                    )}

                                    <div className="my-trip-info">
                                        <h2>{name}</h2>
                                        <p>{place.country}</p>
                                    </div>
                                </Link>

                                <div className="my-trip-actions">
                                    <button
                                        className="remove-button"
                                        onClick={() =>
                                            handleRemove(place.place_id)
                                        }
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        );
                    })}

                </div>
            </main>

            <footer className="footer">
                <div className="footer-content">
                    <h2>WanderLy.</h2>
                    <p>
                        Discover places. Collect moments.
                        Make memories.
                    </p>
                </div>

                <div className="footer-bottom">
                    <p>Designed by Amrutha Sai.</p>
                    <p>Made for the love of travelling ♡</p>
                </div>
            </footer>
        </>
    );
}

export default MyTrips;
