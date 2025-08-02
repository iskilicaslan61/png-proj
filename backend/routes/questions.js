const express = require('express');
const { optionalAuth } = require('../middleware/auth');
const {
    getQuestions,
    getQuestionById,
    getQuestionsBySubject,
    getSubjects,
    getQuestionStats,
    getRandomQuestions
} = require('../controllers/questionController');

const router = express.Router();

// Apply optional authentication to all routes
router.use(optionalAuth);

// Get all questions with filters
router.get('/', getQuestions);

// Get single question by ID
router.get('/:id', getQuestionById);

// Get questions by subject
router.get('/subject/:subject', getQuestionsBySubject);

// Get available subjects
router.get('/subjects/list', getSubjects);

// Get question statistics
router.get('/stats/overview', getQuestionStats);

// Get random questions for practice
router.get('/random/practice', getRandomQuestions);

module.exports = router; 