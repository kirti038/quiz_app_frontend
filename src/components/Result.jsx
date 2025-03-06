import React from "react";
import { useLocation, Link } from "react-router-dom";

const Result = () => {
  const location = useLocation();
  const { username, score, total } = location.state || { username: "Anonymous", score: 0, total: 0 };
  const percentage = total ? Math.round((score / total) * 100) : 0;
  const passed = percentage >= 50;

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Quiz Completed!</h1>
        <div className="space-y-4 text-gray-700 text-lg mb-6">
          <p><span className="font-medium">Username:</span> {username}</p>
          <p><span className="font-medium">Total Questions:</span> {total}</p>
          <p><span className="font-medium">Score:</span> {score}</p>
          <p><span className="font-medium">Percentage:</span> {percentage}%</p>
          <p>
            <span className="font-medium">Result:</span>{" "}
            <span className={passed ? "text-green-600" : "text-red-600"}>
              {passed ? "Passed" : "Failed"}
            </span>
          </p>
        </div>
        <Link
          to="/"
          className="bg-blue-500 text-white py-3 px-6 rounded hover:bg-blue-600 transition"
        >
          Restart Quiz
        </Link>
      </div>
    </div>
  );
};

export default Result;
