import React, { useState, useEffect, useRef } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const backendUrl = "http://localhost:5000";
  const codeInputRef = useRef(null);

  useEffect(() => {
    if (step === 2 && codeInputRef.current) {
      codeInputRef.current.focus();
    }
  }, [step]);

  const sendCode = async () => {
    setError("");
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/auth/send-code`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send code.");
      setStep(2);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const verifyCode = async () => {
    setError("");
    if (!code) {
      setError("Please enter the verification code.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/auth/verify-code`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Verification failed.");

      // Assuming backend returns: { token: "verified" }
      localStorage.setItem("userEmail", email); 
      localStorage.setItem("token", data.token);
      
      onLogin();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleEmailKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendCode();
    }
  };

  const handleCodeKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      verifyCode();
    }
  };

  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center relative">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center opacity-45"
    style={{ backgroundImage: "url('/images/login-bg.jpg')" }}
  ></div>

  {/* App Title */}
  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center z-10">
    <h1 className="text-5xl font-extrabold text-blue-600 tracking-wide drop-shadow-lg">
      HelpUp
    </h1>
    <p className="text-gray-700 text-sm mt-1 italic">
      Volunteer & Make Difference
    </p>
  </div>

  {/* Login Card */}
  <div className="flex flex-col md:flex-row items-center justify-between gap-10 z-20 mt-28 md:mt-0">
    {/* Welcome Message (like Facebook left side) */}
    <div className="max-w-md text-center md:text-left">
      <h2 className="text-4xl font-bold text-blue-800 mb-2">
        Welcome to HelpUp
      </h2>
      <p className="text-gray-700 text-lg">
        Join events that make a difference in your community.
      </p>
    </div>

    {/* Login Box */}
    <div className="bg-white shadow-lg rounded-lg p-6 w-80">
      <h3 className="text-2xl font-semibold text-center text-gray-800 mb-4">
        Login
      </h3>

      {step === 1 ? (
        <>
          <input
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleEmailKeyDown}
            className="w-full p-2 border border-gray-300 rounded mb-3"
          />
          <button
            onClick={sendCode}
            disabled={loading}
            className={`w-full py-2 rounded text-white font-semibold ${
              loading ? "bg-blue-300" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Sending..." : "Send Verification Code"}
          </button>
        </>
      ) : (
        <>
          <button
            onClick={() => {
              setStep(1);
              setError("");
            }}
            className="text-blue-600 text-sm underline mb-3"
            disabled={loading}
          >
            Back to Email
          </button>

          <input
            type="text"
            value={code}
            placeholder="Enter the 6-digit code"
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleCodeKeyDown}
            ref={codeInputRef}
            className="w-full p-2 border border-gray-300 rounded mb-3"
          />
          <button
            onClick={verifyCode}
            disabled={loading}
            className={`w-full py-2 rounded text-white font-semibold ${
              loading ? "bg-green-300" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Verifying..." : "Verify & Login"}
          </button>
        </>
      )}

      {error && <p className="text-red-600 mt-2 text-center">{error}</p>}
    </div>
  </div>
</div>
);
}

export default Login;
