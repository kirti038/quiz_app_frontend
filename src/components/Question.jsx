import React from "react";

const Question = ({ question, options, onAnswer }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{question}</h2>
      <ul className="grid grid-cols-1 gap-4">
        {options.map((option, index) => (
          <li key={index}>
            <button
              onClick={() => onAnswer(index)}
              className="w-full py-3 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Question;
