import React, { useState } from "react";

const QuizPage = () => {
  // Sample questions
  const questions = [
    {
      id: 1,
      question: "Which language runs in a web browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      correctAnswer: "JavaScript",
    },
    {
      id: 2,
      question: "What does CSS stand for?",
      options: [
        "Central Style Sheets",
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Creative Style System",
      ],
      correctAnswer: "Cascading Style Sheets",
    },
    {
      id: 3,
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "Hyperlinks and Text Markup Language",
        "Home Tool Markup Language",
        "HighText Machine Language",
      ],
      correctAnswer: "HyperText Markup Language",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleAnswerClick = (answer) => {
    setSelectedAnswer(answer);
    setIsCorrect(answer === questions[currentQuestion].correctAnswer);
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setCurrentQuestion((prev) => prev + 1);
  };

  const question = questions[currentQuestion];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🧠 Quiz Time</h1>
      <div style={styles.card}>
        <h2 style={styles.question}>
          {currentQuestion + 1}. {question.question}
        </h2>
        <div style={styles.options}>
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              disabled={selectedAnswer !== null}
              style={{
                ...styles.optionButton,
                backgroundColor:
                  selectedAnswer === option
                    ? isCorrect
                      ? "lightgreen"
                      : "salmon"
                    : "#fff",
              }}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Conditional Rendering */}
        {selectedAnswer && (
          <p style={isCorrect ? styles.correctText : styles.wrongText}>
            {isCorrect
              ? "✅ Correct!"
              : `❌ Wrong! The right answer is "${question.correctAnswer}".`}
          </p>
        )}

        {/* Next Button */}
        {selectedAnswer && currentQuestion < questions.length - 1 && (
          <button style={styles.nextButton} onClick={handleNext}>
            Next Question →
          </button>
        )}

        {selectedAnswer && currentQuestion === questions.length - 1 && (
          <p style={styles.endText}>🎉 You’ve reached the end of the quiz!</p>
        )}
      </div>
    </div>
  );
};

// Simple CSS-in-JS styles
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "50px",
  },
  title: {
    color: "#333",
    marginBottom: "20px",
  },
  card: {
    backgroundColor: "#f8f9fa",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "450px",
    textAlign: "center",
  },
  question: {
    marginBottom: "20px",
  },
  options: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  optionButton: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
  correctText: {
    color: "green",
    fontWeight: "bold",
    marginTop: "15px",
  },
  wrongText: {
    color: "red",
    fontWeight: "bold",
    marginTop: "15px",
  },
  nextButton: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  endText: {
    marginTop: "20px",
    color: "#333",
    fontWeight: "bold",
  },
};

export default QuizPage;
