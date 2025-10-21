// frontend/src/App.jsx

import React, { useState, useEffect } from 'react';
import Clock from './components/Clock';
import './App.css'; // Use the default App.css for general styling

const API_URL = 'http://localhost:3001'; // URL for the Node.js backend

function App() {
    const [problem, setProblem] = useState(null);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    // Function to fetch a problem from the Node.js API
    const fetchProblem = async (id = 1) => {
        setIsLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/problem/${id}`);
            const data = await response.json();
            setProblem(data);
            setFeedback('');
            setUserAnswer(''); // Reset answer for the new problem
        } catch (error) {
            console.error('Error fetching problem:', error);
            setFeedback('Failed to load puzzle. Check the Node.js server.');
        } finally {
            setIsLoading(false);
        }
    };

    // Function to submit the answer to the Node.js API
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!problem || !userAnswer) return;

        try {
            const response = await fetch(`${API_URL}/api/validate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    problemId: problem.id,
                    userAnswer: userAnswer.trim(), // e.g., "03:45"
                }),
            });
            const data = await response.json();
            setFeedback(data.message);
        } catch (error) {
            console.error('Error submitting answer:', error);
            setFeedback('An error occurred during validation.');
        }
    };

    // Load the first problem on mount
    useEffect(() => {
        fetchProblem(1); // Start with problem ID 1
    }, []);

    // Render Logic
    if (isLoading) {
        return <div className="app-container">Loading...</div>;
    }

    if (!problem) {
        return <div className="app-container">Error loading application data.</div>;
    }

    return (
        <div className="app-container">
            <h1>🕰️ Time Puzzle App (Problem {problem.id})</h1>
            <p>A multi-page structure would involve React Router, but here's the core interaction:</p>
            <hr />

            <section className="puzzle-section">
                <h2>Read the Clock</h2>
                
                {/* Clock Visualization */}
                <Clock hour={problem.hour} minute={problem.minute} /> 
                
                {/* Word Problem Part */}
                <div className="word-problem">
                    <h3>Time Word Problem:</h3>
                    <p>"{problem.wordProblem}"</p>
                </div>

                <form onSubmit={handleSubmit} className="answer-form">
                    <label htmlFor="answer">Enter Time (e.g., 03:45):</label>
                    <input
                        id="answer"
                        type="text"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="HH:MM"
                        required
                    />
                    <button type="submit">Check Answer</button>
                    <button type="button" onClick={() => fetchProblem(2)} style={{marginLeft: '10px'}}>
                        Next Problem
                    </button>
                </form>
                
                {/* Feedback */}
                <p className="feedback" style={{ color: feedback.includes('Correct') ? 'green' : 'red' }}>
                    **{feedback}**
                </p>
            </section>
        </div>
    );
}

export default App;