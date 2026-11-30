# 🌿 WanderLy — Discover. Explore. Wander.

**WanderLy** is a React-based travel discovery web application that helps users explore destinations, discover nearby tourist attractions, check current weather conditions and save their favourite places for future reference.

🔗 **Live Demo:** https://wanderlytrips.netlify.app/

---

## ✨ Features

- **Destination Search:** Search for destinations, cities and countries using Geoapify Geocoding API.
- **Destination Discovery:** View destination details, location information and relevant images.
- **Weather Updates:** Check current temperature, humidity, wind speed and weather conditions using Open-Meteo.
- **Nearby Attractions:** Discover tourist attractions around a selected destination using Geoapify Places API.
- **Attraction Images:** Dynamically retrieve attraction images using Wikimedia Commons.
- **Google Maps Integration:** Open nearby attraction locations directly in Google Maps.
- **My Trips:** Save favourite destinations, revisit their details and remove saved destinations.
- **Responsive UI:** A clean, travel-inspired interface designed for different screen sizes.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React.js | Building the user interface |
| JavaScript (ES6+) | Application logic |
| Vite | Development and build tooling |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layouts |
| React Router DOM | Client-side navigation |
| Geoapify Geocoding API | Destination search |
| Geoapify Places API | Nearby attraction discovery |
| Open-Meteo API | Current weather information |
| Wikimedia Commons API | Destination and attraction images |
| LocalStorage | Saving favourite destinations |
| Netlify | Deployment |

---

## 📁 Project Structure

```text
WanderLy/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── SearchResults.jsx
│   │   ├── DestinationDetails.jsx
│   │   ├── MyTrips.jsx
│   │   └── ItineraryPlanner.jsx
│   │
│   ├── services/
│   │   ├── destination.js
│   │   ├── weather.js
│   │   └── places.js
│   │
│   ├── utils/
│   │   └── getDestinationImage.js
│   │
│   ├── context/
│   ├── data/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run WanderLy locally.

### 1. Clone the repository

```bash
git clone https://github.com/amrutha18k/WanderLy.git
```

### 2. Navigate to the project directory

```bash
cd WanderLy
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your Geoapify API key:

```env
VITE_GEOAPIFY_API_KEY=your_api_key_here
```

Get an API key from [Geoapify](https://myprojects.geoapify.com/).

Keep your `.env` file out of version control. Since this is a frontend application, the Geoapify key is exposed in the browser bundle; configure appropriate API-key restrictions.

### 5. Run the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 6. Create a production build

```bash
npm run build
```

---

## 🌐 APIs and External Services

### Geoapify
Used for:
- Searching destinations through geocoding.
- Discovering nearby tourist attractions using geographical coordinates.

Website: https://www.geoapify.com/

### Open-Meteo
Used to retrieve current weather information based on destination latitude and longitude.

Website: https://open-meteo.com/

### Wikimedia Commons
Used to search for destination and attraction images dynamically.

Website: https://commons.wikimedia.org/

### Google Maps
Used to open attraction locations through Google Maps search links.

Website: https://maps.google.com/

---

## 🚀 Deployment

WanderLy is deployed on **Netlify** and connected to its GitHub repository.

🔗 **Live Application:** https://wanderlytrips.netlify.app/

---

## 👩‍💻 Author

**Amrutha Sai**

- GitHub: https://github.com/amrutha18k

---

