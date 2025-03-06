import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./index";
import Quiz from "./components/Quiz";
import Result from './components/Result'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />  {/* Add this route */}
      </Routes>
    </Router>
  );
}

export default App;
