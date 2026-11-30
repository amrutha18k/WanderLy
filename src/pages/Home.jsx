import './Home.css'
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import getWeather from '../services/weather';
import searchDestinations from '../services/destination';

function Home(){
    const navigate=useNavigate();
    const [destination,setDestination]=useState("");
    const images = [
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e',
    'https://images.unsplash.com/photo-1516483638261-f4dbaf036963',
    'https://images.unsplash.com/photo-1519608487953-e999c86e7455',
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0'
    ];
    useEffect(() => {
        getWeather();
    }, []);
    
    const [currentImage, setCurrentImage] = useState(0);
    useEffect(() => {
    const timer = setInterval(() => {
        setCurrentImage((prevImage) => {
        return (prevImage + 1) % images.length;
        });
    }, 3000);

    return () => {
        clearInterval(timer);
    };

    }, []);
    async function handleSearch() {
    if (destination.trim() === "") {
        return;
    }

    try {
        const results = await searchDestinations(destination.trim());
        console.log("Search results:", results);
        navigate('/search', {
            state: {
                results: results,
                query: destination.trim()
            }
        });

    } catch (error) {
        console.error("Search failed:", error);
    }
}
    return (
        <>
        <main>
            <section className="hero" >
                <div
                    className="hero-image"
                    style={{ backgroundImage: `url(${images[currentImage]})` }}
                ></div>
                <div
  className="hero-image next-image"
  style={{
    backgroundImage: `url(${images[(currentImage + 1) % images.length]})`
  }}
></div>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <p className="hero-subtitle">
                        YOUR WANDERING BEGINS HERE
                    </p>
                    <h1>
                        Find your somewhere.
                    </h1>
                    <p className="hero-description">
                        Discover beautiful places, collect experiences,
                        and plan journeys worth remembering.
                    </p>
                    <div className="hero-search">
                        <input type="text" placeholder="Where would you like to go?"
                            value={destination}
                            onChange={
                                (e)=> setDestination(e.target.value)
                            }   
                        ></input>
                        <button onClick={handleSearch}>
                            Explore →
                        </button>
                    </div>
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

export default Home;