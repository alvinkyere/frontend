import { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <div className="w-full max-w-md">
        {showLogin ? <Login /> : <Signup onSignup={() => setShowLogin(true)} />}

        <div className="text-center mt-4">
          {showLogin ? (
            <p>
              Dont have an account?{" "}
              <button
                onClick={() => setShowLogin(false)}
                className="text-blue-400 underline"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button
                onClick={() => setShowLogin(true)}
                className="text-blue-400 underline"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
