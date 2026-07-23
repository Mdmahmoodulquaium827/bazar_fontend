import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider
} from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirect = searchParams.get("redirect") || "/";

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    await signInWithEmailAndPassword(auth, email, password);

    // Go to the redirect destination
    navigate(redirect);

  } catch (error) {
    setError("Invalid email or password");
  }
};

const googleProvider = new GoogleAuthProvider();

const handleGoogleLogin = async () => {
  try {
    await signInWithPopup(auth, googleProvider);

    // Go to the redirect destination
    navigate(redirect);

  } catch (error) {
    setError("Google login failed");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-40 w-screen pb-10 ">

      <div className="bg-white p-10 rounded-2xl shadow-md w-96 ">

        <h1 className="text-3xl font-bold text-green-900 text-center mb-8">
          Login
        </h1>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg mb-4"
            required
          />


          {/* Password */}
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg mb-4"
            required
          />


          {/* Error */}
          {error && (
            <p className="text-red-500 mb-4">
              {error}
            </p>
          )}


          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-green-800 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
          >
            Login
          </button>

        </form>
        <div className="flex items-center my-6">
        <hr className="flex-1 border-gray-300" />
        <span className="px-3 text-gray-500">OR</span>
        <hr className="flex-1 border-gray-300" />
        </div>

        <button
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 shadow-sm transition"
        >
        <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="w-5 h-5"
        />

        Continue with Google
        </button>

      </div>

    </div>
  );
}