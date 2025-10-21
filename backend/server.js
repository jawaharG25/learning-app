// backend/server.js

const express = require('express');
const cors = require('cors');
const problems = require('./problems.json'); // Load the JSON data
const app = express();
const port = 3001;

// Middleware
app.use(cors()); // Allows front-end to communicate
app.use(express.json()); // Parses incoming JSON requests

// ----------------------
// API Endpoints
// ----------------------

// GET /api/problem/:id - Gets a specific problem
app.get('/api/problem/:id', (req, res) => {
    const problemId = parseInt(req.params.id);
    const problem = problems.find(p => p.id === problemId);

    if (problem) {
        // Send only the necessary info for the *front-end* visualization/question
        const { id, hour, minute, wordProblem } = problem;
        res.json({ id, hour, minute, wordProblem });
    } else {
        res.status(404).send('Problem not found');
    }
});

// POST /api/validate - Validates the user's answer
app.post('/api/validate', (req, res) => {
    const { problemId, userAnswer } = req.body;
    const problem = problems.find(p => p.id === problemId);

    if (!problem) {
        return res.status(404).send('Problem not found');
    }

    // Simple validation logic
    const isCorrect = userAnswer === problem.correctAnswer;
    
    res.json({
        isCorrect: isCorrect,
        message: isCorrect ? 'Correct! 🎉' : `Incorrect. The correct time is ${problem.correctAnswer}.`
    });
});


// Start the server
app.listen(port, () => {
    console.log(`Node.js API running at http://localhost:${port}`);
});