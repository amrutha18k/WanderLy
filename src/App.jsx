import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import DestinationDetails from './pages/DestinationDetails';
import MyTrips from './pages/MyTrips';
import ItineraryPlanner from './pages/ItineraryPlanner';
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} ></Route>
        <Route path="/search" element={<SearchResults />}></Route>
        <Route path="/destination/:id" element={<DestinationDetails />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/planner/:id" element={<ItineraryPlanner />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
