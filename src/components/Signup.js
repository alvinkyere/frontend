import { useState } from "react";

function Signup({ onSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [major, setMajor] = useState("");
  const [topics, setTopics] = useState("");
  const [times, setTimes] = useState("");
  const [location, setLocation] = useState("");
  const [days, setDays] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatError = (errData, status) => {
    if (!errData) return `Signup failed${status ? ` (HTTP ${status})` : ""}.`;
    if (typeof errData === "string") return errData;
    if (typeof errData === "object") {
      return Object.entries(errData)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
        .join(" | ");
    }
    return String(errData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (password !== password2) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const API_BASE = process.env.REACT_APP_API_BASE || "http://127.0.0.1:8000";
      const res = await fetch(`${API_BASE}/api/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          password2,
          major,
          topics: topics.trim() ? topics.split(",").map((t) => t.trim()) : [],
          times: times,
          location,
          days: days.trim() ? days.split(",").map((d) => d.trim()) : [],
        }),
      });

      if (!res.ok) {
        let errData = null;
        try {
          errData = await res.json();
        } catch {
          try {
            errData = await res.text();
          } catch {
            errData = null;
          }
        }
        console.error("Signup error:", res.status, errData);
        setError(formatError(errData, res.status));
        setIsSubmitting(false);
        return;
      }

      const data = await res.json();
      console.log("Signup successful:", data);
      setSuccess(true);
      setError("");
      
      // Clear form
      setEmail("");
      setPassword("");
      setPassword2("");
      setMajor("");
      setTopics("");
      setTimes("");
      setLocation("");
      setDays("");
      
      onSignup && onSignup();
    } catch (err) {
      console.error("Network/signup request failed:", err);
      setError("Network error. Make sure the backend is running and reachable.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white text-black p-8 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>

        {error && <p className="text-red-500 mb-2 text-sm">{error}</p>}
        {success && <p className="text-green-500 mb-2">Account created! You can log in now.</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password (min 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
          required
          minLength={8}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
          required
        />
        <input
          type="text"
          placeholder="Major (optional)"
          value={major}
          onChange={(e) => setMajor(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="text"
          placeholder="Topics (comma separated, optional)"
          value={topics}
          onChange={(e) => setTopics(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="time"
          placeholder="Preferred study time"
          value={times}
          onChange={(e) => setTimes(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="text"
          placeholder="Location (optional)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="text"
          placeholder="Days (e.g., Monday, Wednesday, optional)"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-black text-white p-2 rounded hover:bg-gray-800 disabled:bg-gray-400"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default Signup;