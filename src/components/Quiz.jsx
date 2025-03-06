import React, { useEffect, useState } from "react";
import Question from "./Question";
import { getServerData } from "../helper/helper";
import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const [quizData, setQuizData] = useState({ questions: [], answers: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  // Retrieve username from localStorage
  const username = localStorage.getItem("quizUsername");

  useEffect(() => {
    async function fetchQuizData() {
      setIsLoading(true);
      try {
        const data = await getServerData("https://quizapp-backend-1-tnjg.onrender.com/api/questions");
        console.log("Fetched API data:", data);  // Log for debugging
        if (Array.isArray(data)) {
          // Adjust the state to match the API response structure
          setQuizData({ questions: data, answers: data.map(question => /* determine correct answer index */ 0) });
        } else {
          throw new Error("Invalid API response structure");
        }
      } catch (error) {
        console.error("Error fetching questions:", error);
        alert("Error fetching questions. Please try again later.");
      }
      setIsLoading(false);
    }
    fetchQuizData();
  }, []);
  

  const handleAnswer = (selectedIndex) => {
    // Compare selected option index with the correct answer from the answers array
    if (selectedIndex === quizData.answers[currentIdx]) {
      setScore(prev => prev + 1);
    }
    // Move to next question or finish quiz
    if (currentIdx < quizData.questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Pass the final score along with username and total questions via state
      navigate("/result", { state: { username, score: score + (selectedIndex === quizData.answers[currentIdx] ? 1 : 0), total: quizData.questions.length } });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-xl text-gray-700">Loading questions...</p>
      </div>
    );
  }

  if (quizData.questions.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-xl text-gray-700">No questions available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-lg">
        <Question 
          question={quizData.questions[currentIdx].question} 
          options={quizData.questions[currentIdx].options} 
          onAnswer={handleAnswer} 
        />
        <div className="mt-6 text-center text-gray-700">
          <p>Question {currentIdx + 1} of {quizData.questions.length}</p>
          <p>Score: {score}</p>
        </div>
      </div>
    </div>
  );
};

export default Quiz;