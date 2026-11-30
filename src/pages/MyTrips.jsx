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
            (place) => place.id !== id
        );

        localStorage.setItem(
            'savedDestinations',
            JSON.stringify(updatedDestinations)
        );

        setSavedDestinations(updatedDestinations);
    }
    return (
        <main className="my-trips-page">
            <div className="my-trips-header">
            <h1>My Trips</h1>
            <p>Your saved destinations, all in one place.</p>
            </div>
            <div className="my-trips-grid">
                {savedDestinations.length === 0 && (
                    <div className="empty-trips">
                        <h2>No saved destinations yet!</h2>
                        <p>Start exploring and save places you'd love to visit.</p>
                        <Link to="/">Explore destinations</Link>
                    </div>
                )}
                {savedDestinations.map((place) => (
                    <Link
                    to={`/destination/${place.id}`}
                    className="my-trip-card"
                    key={place.id}
                    >
                    <img src={place.image} alt={place.name} />

                    <div className="my-trip-info">
                        <h2>{place.name}</h2>
                        <p>{place.country}</p>
                        <button
                            className="remove-button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleRemove(place.id);
                            }}
                            >
                            Remove
                        </button>
                    </div>
                    </Link>
                ))}
            </div>
        </main>
    );
}

export default MyTrips;