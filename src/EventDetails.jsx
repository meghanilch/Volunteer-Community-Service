import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
} from "react-share";
const events = [
  {
    id: 1,
    title: "Beach Cleanup",
    date: "April 5, 2025",
    time: "10:00 AM",
    location: "Juhu Beach, Mumbai",
    image: "/images/beach.jpg",
    category: "Environmental",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=Juhu+Beach+Mumbai",
    description:
      "Join us for a beach cleanup at Juhu Beach to help remove plastic waste and protect marine life.",
  },
  {
    id: 2,
    title: "Tree Planting",
    date: "April 10, 2025",
    time: "9:00 AM",
    location: "Lodhi Garden, New Delhi",
    image: "/images/tree.jpg",
    category: "Environmental",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=Lodhi+Garden+New+Delhi",
    description:
      "Help us plant new trees in Lodhi Garden to increase greenery and reduce pollution in the city.",
  },
  {
    id: 3,
    title: "Food Drive",
    date: "April 15, 2025",
    time: "2:00 PM",
    location: "Seva Kitchen, Pune",
    image: "/images/food.jpg",
    category: "Community",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=Seva+Kitchen+Pune",
    description:
      "Support the food drive by helping package and distribute meals to those in need.",
  },
  {
    id: 4,
    title: "Animal Shelter Help",
    date: "April 20, 2025",
    time: "11:00 AM",
    location: "Blue Cross of India, Chennai",
    image: "/images/animal.jpg",
    category: "Animal Care",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=Blue+Cross+of+India+Chennai",
    description:
      "Volunteer at the animal shelter to care for stray and rescued animals and support adoption efforts.",
  },
  {
    id: 5,
    title: "Park Restoration",
    date: "April 22, 2025",
    time: "1:00 PM",
    location: "Cubbon Park, Bengaluru",
    image: "/images/park.jpg",
    category: "Environmental",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=Cubbon+Park+Bengaluru",
    description:
      "Join hands to restore Cubbon Park with cleaning, painting benches, and planting flowers.",
  },
  {
    id: 6,
    title: "School Supplies Drive",
    date: "April 25, 2025",
    time: "3:00 PM",
    location: "Community Hall, Hyderabad",
    image: "/images/school.jpg",
    category: "Education",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=Community+Hall+Hyderabad",
    description:
      "Help distribute school supplies to underprivileged students and encourage their education.",
  },
  {
    id: 7,
    title: "Senior Home Visit",
    date: "April 28, 2025",
    time: "4:00 PM",
    location: "Dignity Foundation, Mumbai",
    image: "/images/oldage.jpg",
    category: "Companionship",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=Dignity+Foundation+Mumbai",
    description:
      "Spend quality time with elderly residents through games, conversations, and storytelling.",
  },
  {
    id: 8,
    title: "Blood Donation Camp",
    date: "April 30, 2025",
    time: "8:00 AM",
    location: "AIIMS Hospital, New Delhi",
    image: "/images/blood.jpg",
    category: "Health",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcs&q=AIIMS+Hospital+New+Delhi",
    description:
      "Donate blood to save lives at the AIIMS Hospital’s emergency donation drive.",
  },
  {
    id: 9,
    title: "Youth Shelter",
    date: "May 3, 2025",
    time: "9:30 AM",
    location: "Udayan Care, Ghaziabad",
    image: "/images/youth.jpg",
    category: "Community",
    mapEmbedUrl:
      "https://www.google.com/maps/embed/v1/place?key=AIzaSyDog8e5K_57kuyLItMB_sy1jJOSiUTjbcsY&q=Udayan+Care+Ghaziabad",
    description:
      "Engage with youth at the shelter through workshops and recreational activities.",
  },
];
export default function EventDetails() {
  const { id } = useParams();
  const event = events.find((e) => e.id === parseInt(id));

  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      checkIfJoined(savedEmail);
    }
  }, [event?.id]);

  const checkIfJoined = async (userEmail) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/volunteers/check?email=${userEmail}&eventId=${event.id}`
      );
      const data = await res.json();
      if (res.ok && data.joined) {
        setJoined(true);
      }
    } catch (err) {
      console.error("Error checking registration", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const userEmail = formData.get("email");

    const data = {
      name,
      email: userEmail,
      phone,
      eventId: event.id,
    };

    try {
      const res = await fetch("http://localhost:5000/api/volunteers/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok) {
        localStorage.setItem("userEmail", userEmail);
        setEmail(userEmail);
        setJoined(true);
      } else {
        alert(result.message || "You already registered.");
      }
    } catch (err) {
      alert("Server error. Please try again later.");
    }
  };

  if (!event) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <h2 className="text-3xl font-semibold mb-4">Event not found</h2>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center py-10 px-4"
      style={{ backgroundImage: "url('/images/volun-bg.jpg')" }}
    >
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-72 object-cover"
        />

        <div className="p-6 md:p-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{event.title}</h1>
          <p className="text-gray-600 mb-4 italic">{event.category}</p>

          <div className="space-y-1 text-gray-700 mb-6">
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Time:</strong> {event.time}</p>
            <p><strong>Location:</strong> {event.location}</p>
          </div>

          <p className="text-lg text-gray-800 leading-relaxed mb-8">{event.description}</p>

          {/* Map Embed */}
          <div className="mb-10 rounded-lg overflow-hidden border border-gray-300">
            <iframe
              title={`Map of ${event.title}`}
              src={event.mapEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Volunteer Registration or Joined Message */}
          <div className="bg-gray-100 p-6 rounded-lg shadow mb-10">
            <h3 className="text-2xl font-semibold mb-4">Interested in this event?</h3>

            {joined ? (
              <p className="text-green-600 font-medium">
                ✅ You have already joined this event.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Your Name:</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Your Email:</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone Number:</label>
                  <input
                    type="text"
                    name="phone"
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  Join Event
                </button>
              </form>
            )}
          </div>

          {/* Share Buttons */}
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Share this event</h3>
            <div className="flex space-x-4">
              <FacebookShareButton url={window.location.href} quote={event.title}>
                <FacebookIcon size={40} round />
              </FacebookShareButton>
              <TwitterShareButton url={window.location.href} title={event.title}>
                <TwitterIcon size={40} round />
              </TwitterShareButton>
              <WhatsappShareButton url={window.location.href} title={event.title}>
                <WhatsappIcon size={40} round />
              </WhatsappShareButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
