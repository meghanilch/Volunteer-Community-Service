import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Settings({ onLogout }) {
  // Initialize with values from localStorage if available
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem('userSettings');
    return savedSettings ? JSON.parse(savedSettings) : {
      emailNotifications: true,
      darkMode: false,
      pushNotifications: false,
      language: "english",
      privacyMode: "public"
    };
  });

  // Apply dark mode effect when it changes
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
    
    // Save settings automatically when they change
    localStorage.setItem('userSettings', JSON.stringify(settings));
  }, [settings]);

  // Handler for all toggle settings
  const handleToggle = (setting) => {
    setSettings(prevSettings => ({
      ...prevSettings,
      [setting]: !prevSettings[setting]
    }));
  };

  // Handler for dropdown settings
  const handleChange = (setting, value) => {
    setSettings(prevSettings => ({
      ...prevSettings,
      [setting]: value
    }));
  };

  return (
    <div className={`max-w-md mx-auto p-6 ${settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'} rounded shadow-lg mt-10 transition-colors duration-300`}>
      <h2 className={`text-3xl font-bold ${settings.darkMode ? 'text-blue-400' : 'text-blue-900'} mb-6`}>Settings</h2>

      {/* Email Notifications */}
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <span className="font-medium">Email Notifications</span>
          <p className="text-sm text-gray-500">Receive updates via email</p>
        </div>
        <button
          onClick={() => handleToggle('emailNotifications')}
          className={`px-4 py-2 rounded-full font-semibold transition ${
            settings.emailNotifications ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-700"
          }`}
        >
          {settings.emailNotifications ? "On" : "Off"}
        </button>
      </div>

      {/* Push Notifications */}
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <span className="font-medium">Push Notifications</span>
          <p className="text-sm text-gray-500">Receive alerts on your browser</p>
        </div>
        <button
          onClick={() => handleToggle('pushNotifications')}
          className={`px-4 py-2 rounded-full font-semibold transition ${
            settings.pushNotifications ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-700"
          }`}
        >
          {settings.pushNotifications ? "On" : "Off"}
        </button>
      </div>

      {/* Dark Mode */}
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <span className="font-medium">Dark Mode</span>
          <p className="text-sm text-gray-500">Toggle light/dark appearance</p>
        </div>
        <button
          onClick={() => handleToggle('darkMode')}
          className={`px-4 py-2 rounded-full font-semibold transition ${
            settings.darkMode ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-700"
          }`}
        >
          {settings.darkMode ? "On" : "Off"}
        </button>
      </div>

      {/* Language Selection */}
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <span className="font-medium">Language</span>
          <p className="text-sm text-gray-500">Choose your preferred language</p>
        </div>
        <select
          value={settings.language}
          onChange={(e) => handleChange('language', e.target.value)}
          className={`px-4 py-2 rounded font-medium ${settings.darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-800'} border`}
        >
          <option value="english">English</option>
          <option value="spanish">Spanish</option>
          <option value="french">French</option>
          <option value="german">German</option>
        </select>
      </div>

      {/* Privacy Mode */}
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <div>
          <span className="font-medium">Profile Privacy</span>
          <p className="text-sm text-gray-500">Control your profile visibility</p>
        </div>
        <select
          value={settings.privacyMode}
          onChange={(e) => handleChange('privacyMode', e.target.value)}
          className={`px-4 py-2 rounded font-medium ${settings.darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-800'} border`}
        >
          <option value="public">Public</option>
          <option value="friends">Friends Only</option>
          <option value="private">Private</option>
        </select>
      </div>

      {/* Navigation Links */}
      <div className="flex justify-between mb-8">
        <Link to="/myevents" className={`${settings.darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline flex items-center`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          My Events
        </Link>
        
        <Link to="/profile" className={`${settings.darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline flex items-center`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          My Profile
        </Link>
      </div>

      {/* Logout button with smaller icon */}
  <button
  onClick={onLogout}
  className={`text-sm flex items-center gap-1 px-1 py-0.5 rounded hover:underline focus:outline-none
    ${settings.darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}
  `}
>
  {/* Logout icon */}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
    />
  </svg>
  <span>Logout</span>
</button>


    </div>
  );
}

export default Settings;
