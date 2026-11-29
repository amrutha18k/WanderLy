import { useParams } from 'react-router-dom';

function DestinationDetails(){
    const { id } = useParams();
    return (
        <div>
            <h1>
                destination details page
            </h1>
        </div>
    );
}

export default DestinationDetails;