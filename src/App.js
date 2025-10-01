import { useState } from "react";

// Login Component
function Login({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const API_BASE = "http://127.0.0.1:8000";
      const res = await fetch(`${API_BASE}/api/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        setError(errData?.detail || "Invalid email or password.");
        setIsSubmitting(false);
        return;
      }

      const data = await res.json();
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      onLogin({ email, token: data.access });
    } catch (err) {
      setError("Network error. Make sure the backend is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">StudyBuds</h1>
          <p className="text-gray-400">Find your perfect study partner</p>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-black">Login</h2>
          
          {error && <p className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded">{error}</p>}
          
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            
            <button 
              onClick={handleSubmit}
              className="w-full bg-black text-white p-3 rounded-lg font-semibold hover:bg-gray-800"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Don't have an account?{" "}
              <button
                onClick={onSwitchToSignup}
                className="text-black font-semibold hover:underline"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Signup Component
function Signup({ onSignup, onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatError = (errData) => {
    if (typeof errData === "string") return errData;
    if (typeof errData === "object") {
      return Object.entries(errData)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
        .join(" | ");
    }
    return "Signup failed";
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess(false);

    if (password !== password2) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const API_BASE = "http://127.0.0.1:8000";
      const res = await fetch(`${API_BASE}/api/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, password2 }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => "Signup failed");
        setError(formatError(errData));
        setIsSubmitting(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => onSignup(), 1500);
    } catch (err) {
      setError("Network error.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">StudyBuds</h1>
          <p className="text-gray-400">Join the study community</p>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-black">Sign Up</h2>

          {error && <p className="text-red-600 mb-4 text-sm bg-red-50 p-3 rounded">{error}</p>}
          {success && <p className="text-green-600 mb-4 bg-green-50 p-3 rounded">Account created!</p>}

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            <input
              type="password"
              placeholder="Password (min 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-black text-white p-3 rounded-lg font-semibold hover:bg-gray-800"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Sign Up"}
            </button>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <button
                onClick={onSwitchToLogin}
                className="text-black font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Profile Setup
function ProfileSetup({ user, onComplete }) {
  const [major, setMajor] = useState("");
  const [topics, setTopics] = useState("");
  const [location, setLocation] = useState("");
  const [days, setDays] = useState([]);
  const [time, setTime] = useState("");

  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const toggleDay = (day) => {
    setDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleComplete = () => {
    onComplete({ major, topics: topics.split(",").map(t => t.trim()), location, days, time });
  };

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="max-w-2xl mx-auto py-8">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-2 text-black">Complete Your Profile</h2>
          <p className="text-gray-600 mb-6">Help us find your perfect study buddies</p>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-black mb-2">Major</label>
              <input
                type="text"
                placeholder="e.g., Computer Science"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-2">Study Topics</label>
              <input
                type="text"
                placeholder="e.g., Data Structures, Calculus (comma separated)"
                value={topics}
                onChange={(e) => setTopics(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-2">Preferred Location</label>
              <input
                type="text"
                placeholder="e.g., Main Library"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-2">Available Days</label>
              <div className="grid grid-cols-2 gap-2">
                {weekDays.map(day => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`p-2 rounded-lg font-medium ${
                      days.includes(day) ? "bg-black text-white" : "bg-gray-200 text-black"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-2">Preferred Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>

            <button
              onClick={handleComplete}
              className="w-full bg-black text-white p-3 rounded-lg font-semibold hover:bg-gray-800"
            >
              Find Study Buddies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dashboard
function Dashboard({ user, profile, onLogout }) {
  const [matches] = useState([
    { id: 1, name: "Sarah Johnson", major: "Computer Science", topics: ["Data Structures", "Algorithms"], match: 85 },
    { id: 2, name: "Mike Chen", major: "Computer Science", topics: ["Web Development"], match: 70 },
  ]);

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="max-w-6xl mx-auto py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white">StudyBuds</h1>
            <p className="text-gray-400">{user.email}</p>
          </div>
          <button
            onClick={onLogout}
            className="bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200 font-semibold"
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="font-semibold text-gray-600 mb-2">Your Major</h3>
            <p className="text-xl font-bold text-black">{profile.major}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="font-semibold text-gray-600 mb-2">Study Location</h3>
            <p className="text-xl font-bold text-black">{profile.location}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="font-semibold text-gray-600 mb-2">Available</h3>
            <p className="text-xl font-bold text-black">{profile.days.join(", ")}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-black mb-6">Your Study Matches</h2>
          
          <div className="space-y-4">
            {matches.map(match => (
              <div key={match.id} className="border border-gray-300 rounded-lg p-5 hover:shadow-md">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-black">{match.name}</h3>
                    <p className="text-gray-600">{match.major}</p>
                  </div>
                  <div className="bg-gray-200 text-black px-3 py-1 rounded-full font-bold text-sm">
                    {match.match}% Match
                  </div>
                </div>
                <div className="mb-3">
                  <span className="text-sm font-semibold text-black">Topics: </span>
                  <span className="text-gray-600">{match.topics.join(", ")}</span>
                </div>
                <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 font-semibold">
                  Connect
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App
function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [showLogin, setShowLogin] = useState(true);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleSignup = () => {
    setShowLogin(true);
  };

  const handleProfileComplete = (profileData) => {
    setProfile(profileData);
  };

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setUser(null);
    setProfile(null);
  };

  if (user && !profile) {
    return <ProfileSetup user={user} onComplete={handleProfileComplete} />;
  }

  if (user && profile) {
    return <Dashboard user={user} profile={profile} onLogout={handleLogout} />;
  }

  return showLogin ? (
    <Login onLogin={handleLogin} onSwitchToSignup={() => setShowLogin(false)} />
  ) : (
    <Signup onSignup={handleSignup} onSwitchToLogin={() => setShowLogin(true)} />
  );
}

export default App;