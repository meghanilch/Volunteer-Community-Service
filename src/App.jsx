import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  Link,
  useLocation,
} from "react-router-dom";
import { ThemeProvider } from "./theme";

import EventDetails from "./EventDetails";
import Login from "./Login";
import Navbar from "./navbar";
import "./index.css";
import Messages from "./pages/Messages";
import Settings from "./pages/settings";
import MyEvents from "./pages/myevents";
const sampleEvents = [
  // your events here ...
  {
    "id": 1,
    "title": "Beach Cleanup",
    "date": "April 5, 2025",
    "time": "10:00 AM",
    "location": "Juhu Beach, Mumbai",
    "image": "/images/beach.jpg",
    "category": "Environmental"
  },
  {
    "id": 2,
    "title": "Tree Planting",
    "date": "April 10, 2025",
    "time": "9:00 AM",
    "location": "Lodhi Garden, New Delhi",
    "image": "/images/tree.jpg",
    "category": "Environmental"
  },
  {
    "id": 3,
    "title": "Food Drive",
    "date": "April 15, 2025",
    "time": "2:00 PM",
    "location": "Seva Kitchen, Pune",
    "image": "/images/food.jpg",
    "category": "Community"
  },
  {
    "id": 4,
    "title": "Animal Shelter Help",
    "date": "April 20, 2025",
    "time": "11:00 AM",
    "location": "Blue Cross of India, Chennai",
    "image": "/images/animal.jpg",
    "category": "Animal Care"
  },
  {
    "id": 5,
    "title": "Park Restoration",
    "date": "April 22, 2025",
    "time": "1:00 PM",
    "location": "Cubbon Park, Bengaluru",
    "image": "/images/park.jpg",
    "category": "Environmental"
  },
  {
    "id": 6,
    "title": "School Supplies Drive",
    "date": "April 25, 2025",
    "time": "3:00 PM",
    "location": "Community Hall, Hyderabad",
    "image": "/images/school.jpg",
    "category": "Education"
  },
  {
    "id": 7,
    "title": "Senior Home Visit",
    "date": "April 28, 2025",
    "time": "4:00 PM",
    "location": "Dignity Foundation, Mumbai",
    "image": "/images/oldage.jpg",
    "category": "Companionship"
  },
  {
    "id": 8,
    "title": "Blood Donation Camp",
    "date": "April 30, 2025",
    "time": "8:00 AM",
    "location": "AIIMS Hospital, New Delhi",
    "image": "/images/blood.jpg",
    "category": "Health"
  },
  {
    "id": 9,
    "title": "Youth Shelter",
    "date": "May 3, 2025",
    "time": "9:30 AM",
    "location": "Udayan Care, Ghaziabad",
    "image": "/images/youth.jpg",
    "category": "Community"
  },
];

function AppWrapper() {
  return (
    <ThemeProvider>
      <Router>
        <App />
      </Router>
    </ThemeProvider>
  );
}
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token === "verified") {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {location.pathname !== "/login" && (
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      )}

      {isLoggedIn && location.pathname === "/" && (
       <header
  className="bg-blue-100 py-10 text-center bg-cover bg-center relative"
  style={{ 
    backgroundImage: 'url("./images/head-bg.jpg")',
    backgroundSize: '28%',
    backgroundBlendMode: 'multiply',
    backgroundColor: 'rgba(59, 130, 246, 0.5)' // Tailwind blue-500 with opacity for overlay
  }}
>
  <div className="relative z-10">
<h1
  className="
    text-4xl font-bold 
    bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 
    bg-clip-text text-transparent
  "
  style={{ textShadow: "1px 1px 1px rgba(0, 0, 50, 0.9)" }}
>
  Volunteer & Make a Difference
</h1>
    <p
  className="mt-2 text-lg text-gray-800"
  style={{ textShadow: "1px 1px 1px rgba(0, 0, 0, 0.6)" }}
>
  Join meaningful events to help your community
</p>
  </div>
</header>
      )}

      <Routes>
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={() => setIsLoggedIn(true)} />
            )
          }
        />
        <Route
          path="/"
          element={isLoggedIn ? <EventList /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/event/:id"
          element={isLoggedIn ? <EventDetails /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/messages"
          element={isLoggedIn ? <Messages /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/settings"
          element={
            isLoggedIn ? <Settings onLogout={handleLogout} /> : <Navigate to="/login" replace />
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
        <Route path="/myevents" element={<MyEvents />} />
      </Routes>

   
    </div>
  );
}

function EventList() {
  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Upcoming Events</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {sampleEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white shadow-md rounded-lg overflow-hidden transform transition-transform hover:scale-105 hover:shadow-xl"
          >
            <img
              src={event.image}
              alt={event.title}
              loading="lazy"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                {event.category}
              </span>
              <h3 className="text-xl font-semibold text-blue-700 mb-1">
                {event.title}
              </h3>
              <p className="text-gray-700">📅 <strong>{event.date}</strong></p>
              <p className="text-gray-700">🕒 <strong>{event.time}</strong></p>
              <p className="text-gray-700">📍 <strong>{event.location}</strong></p>
              <Link to={`/event/${event.id}`}>
                <button className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded hover:from-blue-600 hover:to-purple-700 transition">
                  Join Event
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default AppWrapper;
