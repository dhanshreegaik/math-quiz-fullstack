import React, { useEffect, useState, useRef } from "react";
import API from "./api";

const DEFAULT_TIMER = 30;

export default function Quiz() {
  const [name, setName] = useState(localStorage.getItem("player_name") || "");
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [seconds, setSeconds] = useState(DEFAULT_TIMER);
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [skipped, setSkipped] = useState(() =>
    JSON.parse(localStorage.getItem("skipped") || "[]")
  );
  const [leaderboard, setLeaderboard] = useState([]);
  const startedAtRef = useRef(null);

  // ✅ Load questions
  useEffect(() => {
    API.getQuestions().then(setQuestions);
  }, []);

  // ✅ Timer logic
  useEffect(() => {
    if (!started || showAnswer || paused) return;
    if (seconds <= 0) {
      setShowAnswer(true);
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, started, showAnswer, paused]);

  useEffect(() => {
    localStorage.setItem("skipped", JSON.stringify(skipped));
  }, [skipped]);

  const q = questions[idx];

  function begin() {
    if (!name.trim()) {
      alert("Enter your name to start");
      return;
    }
    localStorage.setItem("player_name", name.trim());
    setStarted(true);
    setScore(0);
    setIdx(0);
    startedAtRef.current = Date.now();
  }

  function onChoose(opt) {
    if (showAnswer) return;
    setSelected(opt);
  }

  function submit() {
    if (showAnswer) return;
    if (selected == null) {
      alert("Choose an option or Skip");
      return;
    }
    const correct = q.correct_option === selected;
    if (correct) setScore((s) => s + 1);
    setShowAnswer(true);
  }

  function next() {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelected(null);
      setShowAnswer(false);
      setSeconds(DEFAULT_TIMER);
    } else {
      finish();
    }
  }

  function skip() {
    setSkipped((arr) => [...arr, q]);
    next();
  }

  function togglePause() {
    setPaused((p) => !p);
  }

  async function finish() {
    const duration = Math.round(
      (Date.now() - (startedAtRef.current || Date.now())) / 1000
    );
    const total = questions.length;
    const accuracy = total ? Math.round((score / total) * 100) : 0;

    try {
      // ✅ Save result
      await API.saveResult({
        player_name: name.trim(),
        score,
        total,
        accuracy,
        duration_sec: duration,
      });

      // ✅ Get leaderboard
      const lb = await API.getLeaderboard();
      setLeaderboard(lb);
    } catch (e) {
      console.error("Failed to save result:", e);
    }

    alert(`Finished! Score ${score}/${total} • Accuracy ${accuracy}%`);
    setStarted(false);
    setIdx(0);
    setSelected(null);
    setShowAnswer(false);
    setSeconds(DEFAULT_TIMER);
  }

  // ✅ Loading screen
  if (questions.length === 0) {
    return (
      <div className="card">
        <h2>⏳ Loading questions...</h2>
      </div>
    );
  }

  // ✅ Welcome / Leaderboard view (before or after quiz)
  if (!started) {
    return (
      <div className="card">
        <h2 style={{ margin: 0 }}>Welcome to ⚡ Quiz Battle</h2>
        <p style={{ opacity: 0.9 }}>
          30s per question • Stop/Resume • Skip & Review • Scores saved
        </p>

        <label>Player name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
        />
        <hr />
        <button className="action primary" onClick={begin}>
          Start
        </button>

        {/* ✅ Show leaderboard only if available */}
        {leaderboard.length > 0 && (
          <div className="leaderboard">
            <h3>🏆 Leaderboard</h3>
            <ol>
              {leaderboard.map((row, i) => (
                <li key={i}>
                  {row.player_name} — {row.score}/{row.total} pts ({row.accuracy}
                  %)
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    );
  }

  // ✅ Game screen
  return (
    <div className="card">
      <div className="row">
        <div>
          <strong>Question {idx + 1}</strong> / {questions.length}
        </div>
        <div className="timer">
          ⏱ {seconds}s {paused ? "(paused)" : ""}
        </div>
      </div>
      <div style={{ opacity: 0.85, fontSize: 13, marginTop: 4, marginBottom: 6 }}>
        {q.category}
      </div>
      <div className="question">{q.question}</div>

      {["a", "b", "c", "d"].map((ch) => {
        const optionText = q[`option_${ch}`];
        const isChosen = selected === ch;
        const isCorrect = showAnswer && ch === q.correct_option;
        const isWrong = showAnswer && isChosen && !isCorrect;
        const cls = isCorrect
          ? "btn correct"
          : isWrong
          ? "btn wrong"
          : isChosen
          ? "btn chosen"
          : "btn";
        return (
          <button
            key={ch}
            className={cls}
            onClick={() => onChoose(ch)}
            disabled={showAnswer}
          >
            {optionText}
          </button>
        );
      })}

      {showAnswer && (
        <div className="meta">
          ✅ Correct: <strong>{q[`option_${q.correct_option}`]}</strong>
        </div>
      )}

      <div className="actions">
        <button className="action secondary" onClick={togglePause}>
          {paused ? "Resume" : "Stop"}
        </button>
        {!showAnswer ? (
          <>
            <button className="action secondary" onClick={skip}>
              Skip
            </button>
            <button className="action primary" onClick={submit}>
              Submit
            </button>
          </>
        ) : (
          <button className="action success" onClick={next}>
            Next ➡
          </button>
        )}
        <button className="action danger" onClick={finish}>
          Finish
        </button>
      </div>

      <div className="meta">
        Score: <strong>{score}</strong>
      </div>
    </div>
  );
}