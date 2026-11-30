
import { useParams } from 'react-router-dom';
import destinations from '../data/destinations';
import './DestinationDetails.css';
import { useState } from 'react';

function DestinationDetails() {
    const { id } = useParams();

    const destination = destinations.find(
        (place) => place.id === Number(id)
    );

    const [savedIds, setSavedIds] = useState(() => {
        const savedDestinations = JSON.parse(
            localStorage.getItem('savedDestinations')
        ) || [];

        return savedDestinations.map((place) => place.id);
    });

    if (!destination) {
        return <h1>Destination not found!</h1>;
    }

    const isSaved = savedIds.includes(destination.id);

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

        setSavedIds((prevIds) => [...prevIds, destination.id]);
    }

    return (
        <main className="destination-details">

            <section className="destination-hero">
                <img src={destination.image} alt={destination.name} />

                <div className="destination-hero-content">
                    <p>{destination.country}</p>
                    <h1>{destination.name}</h1>
                    <p>{destination.description}</p>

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
                <h2>About {destination.name}</h2>
                <p>{destination.description}</p>
            </section>

        </main>
    );
}

export default DestinationDetails;
