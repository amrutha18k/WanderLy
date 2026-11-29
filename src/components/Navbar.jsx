import {Link} from 'react-router-dom';
import './Navbar.css';

function Navbar(){
    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                WanderLy.
            </Link>
            <div className="nav-links">
                <Link to="/">
                    Explore
                </Link>
                <Link to="/my-trips">My trips</Link>
            </div>
        </nav>
    );
}

export default Navbar;