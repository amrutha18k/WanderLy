import './SearchResults.css';
import destinations from '../data/destinations';
import {useSearchParams} from 'react-router-dom';
import { Link } from 'react-router-dom';

function SearchResults(){
    const [searchParams]=useSearchParams();
    const destination=searchParams.get('destination');
    const filteredDestinations = destinations.filter((place) =>
        place.name.toLowerCase().includes(destination.toLowerCase()) ||
        place.country.toLowerCase().includes(destination.toLowerCase())
    );
    return (
        <main className="results-page">

            <div className="results-header">
            <h1>Exploring {destination}</h1>
            <p>Find your next unforgettable experience.</p>
            </div>

            <div className="destination-grid">

            {filteredDestinations.length === 0 && (
                <p>No destinations found. Try another search!</p>
            )}

            {filteredDestinations.map((place) => (
                <Link
                    to={`/destination/${place.id}`}
                    className="destination-card"
                    key={place.id}
                >
                    <img src={place.image} alt={place.name} />

                    <div className="destination-info">
                        <h2>{place.name}</h2>
                        <p>{place.country}</p>
                        <p>{place.description}</p>
                    </div>
                </Link>
            ))}

            </div>
        </main>
    );
}

export default SearchResults;