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
        <div>
            <h1>{destination.name}</h1>
        </div>
    );
}

export default DestinationDetails;