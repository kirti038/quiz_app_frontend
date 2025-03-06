import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Main = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    if (username.trim() === "") {
      alert("Please enter a username.");
      return;
    }
    // Save the username (here we use localStorage; you can also use context or Redux)
    localStorage.setItem("quizUsername", username);
    navigate("/quiz");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Quiz Application</h1>
      <form onSubmit={handleStart} className="w-full max-w-sm">
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full mt-4 bg-blue-500 text-white py-3 rounded hover:bg-blue-600 transition"
        >
          Start Quiz
        </button>
      </form>
    </div>
  );
};

export default Main;
