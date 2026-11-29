import { useParams } from 'react-router-dom';
import destinations from '../data/destinations';
import './DestinationDetails.css';

function DestinationDetails(){
    const { id } = useParams();
    const destination = destinations.find(
        (place) => place.id === Number(id)
    );
    if (!destination) {
        return <h1>Destination not found!</h1>;
    }
   return (
        <main className="destination-details">

            <section className="destination-hero">
                <img src={destination.image} alt={destination.name} />
                
                <div className="destination-hero-content">
                    <p>{destination.country}</p>
                    <h1>{destination.name}</h1>
                    <p>{destination.description}</p>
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