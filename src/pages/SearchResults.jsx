import './SearchResults.css';
import destinations from '../data/destinations';
import {useSearchParams} from 'react-router-dom';

function SearchResults(){
    const [searchParams]=useSearchParams();
    const destination=searchParams.get('destination');
    const filteredDestinations = destinations.filter((place) =>
        place.name.toLowerCase().includes(destination.toLowerCase())
    );
    return (
        <main className="results-page">
            <div className="results-header">
                <div className="destination-grid">
                    <h1>Exploring {destination}</h1>
                    <p>Find your next unforgettable experience.</p>
                    {filteredDestinations.map((place) => (
                        <div className="destination-card" key={place.id}>
                            <img src={place.image} alt={place.name} />
                            <div className="destination-info">
                            <h2>{place.name}</h2>
                            <p>{place.country}</p>
                            <p>{place.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
            </div>
        </main>
    );
}

export default SearchResults;