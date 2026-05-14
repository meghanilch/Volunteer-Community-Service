import React, { useEffect, useState } from 'react';
import { getEvents, createEvent } from '../api';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '' });

  useEffect(() => {
    getEvents().then(({ data }) => setEvents(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createEvent(newEvent);
    setNewEvent({ title: '', description: '', date: '' });
    getEvents().then(({ data }) => setEvents(data));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">Community Events</h1>

      {/* Event Form */}
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded p-6 mb-8 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Title"
          value={newEvent.title}
          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
          className="border p-3 rounded flex-1"
        />
        <input
          type="text"
          placeholder="Description"
          value={newEvent.description}
          onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
          className="border p-3 rounded flex-1"
        />
        <input
          type="date"
          value={newEvent.date}
          onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
          className="border p-3 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
          Add Event
        </button>
      </form>

      {/* Event List as Cards */}
      {events.length === 0 ? (
        <p className="text-center text-gray-500">No events available yet.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event._id} className="bg-white shadow-lg rounded-lg p-6 border">
              <h2 className="text-xl font-semibold text-blue-700 mb-2">{event.title}</h2>
              <p className="text-gray-700 mb-2">{event.description}</p>
              <p className="text-gray-500 text-sm">
                Date: <span className="font-medium">{new Date(event.date).toDateString()}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;