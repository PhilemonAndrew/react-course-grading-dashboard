// src/App.jsx
import React, { useState } from "react";
import './App.css';

function App() {
  const studentName = "Peter James";

  const [scoresArray, setScoresArray] = useState([0, 0, 0]);
  const [adminNote, setAdminNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const average = (
    scoresArray.reduce((s, v) => s + Number(v), 0) / scoresArray.length
  ).toFixed(1);

  const calculateGrade = (avg) => {
    const n = Number(avg);
    if (n >= 70) return "A";
    if (n >= 60) return "B";
    if (n >= 50) return "C";
    return "F";
  };

  const grade = calculateGrade(average);
  const passed = Number(average) >= 50;

  const handleSubmit = () => {
    setSubmitted(true);
    alert("Submission attempted (button is disabled in UI).");
  };

  const handleScoreChange = (index, value) => {
    const newScores = [...scoresArray];
    newScores[index] = value;
    setScoresArray(newScores);
  };

  return (
    <div className={`app-card ${passed ? 'pass' : 'fail'}`}>
      <h3>{studentName} — Performance Dashboard</h3>

      <div className="row">
        <label htmlFor="score1">Assignment Score:</label>
        <input
          id="score1"
          type="number"
          value={scoresArray[0]}
          onChange={(e) => handleScoreChange(0, e.target.value)}
        />
      </div>

      <div className="row">
        <label htmlFor="score2">Midterm Score:</label>
        <input
          id="score2"
          type="number"
          value={scoresArray[1]}
          onChange={(e) => handleScoreChange(1, e.target.value)}
        />
      </div>

      <div className="row">
        <label htmlFor="score3">Exam Score:</label>
        <input
          id="score3"
          type="number"
          value={scoresArray[2]}
          onChange={(e) => handleScoreChange(2, e.target.value)}
        />
      </div>

      <p className="summary"><strong>Average:</strong> {average}%</p>
      <p className="summary"><strong>Grade:</strong> {grade}</p>

      <div className="status">
        <strong>Status:</strong>{" "}
        <span className={`indicator ${passed ? 'pass' : 'fail'}`}>
          {passed ? "Promoted to next Level" : "Academic probation alert"}
        </span>
      </div>

      <hr />

      <div style={{ marginTop: "12px" }}>
        <label htmlFor="adminNote"><strong>Admin Note</strong></label>
        <textarea
          id="adminNote"
          placeholder="Add notes for this student..."
          value={adminNote}
          onChange={(e) => setAdminNote(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={true}
        className="submit-btn"
        aria-disabled="true"
        title="Disabled until admin enables submission"
      >
        Submit Changes (disabled)
      </button>

      {submitted && <p className="submitted-note">Submission attempted.</p>}
    </div>
  );
}

export default App;
