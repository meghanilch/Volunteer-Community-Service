// src/pages/MyEvents.jsx

import React, { useEffect, useState } from "react";
import events from ".//pages";

export default function MyEvents() {
  const [joinedEventIds, setJoinedEventIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (!storedEmail) {
      setLoading(false);
      return;
    }

    setEmail(storedEmail);

    fetch(`http://localhost:5000/api/volunteers/myevents?email=${storedEmail}`)
      .then((res) => res.json())
      .then((data) => {
        setJoinedEventIds(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load my events:", err);
        setLoading(false);
      });
  }, []);

  const joinedEvents = events.filter((e) => joinedEventIds.includes(e.id));

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (!email) return <div className="p-4 text-center">Please register for an event first.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">My Joined Events</h1>

      {joinedEvents.length === 0 ? (
        <p className="text-gray-600">You haven’t joined any events yet.</p>
      ) : (
        <ul className="space-y-6">
          {joinedEvents.map((event) => (
            <li key={event.id} className="border rounded-xl p-4 shadow">
              <h2 className="text-xl font-semibold">{event.title}</h2>
              <p className="text-gray-500">{event.date} at {event.time}</p>
              <p className="text-gray-600">{event.location}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
