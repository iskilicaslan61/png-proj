const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
    submitAnswer,
    getUserProgress,
    getUserStats,
    getSessionProgress,
    testProgressData
} = require('../controllers/progressController');

const router = express.Router();

// Apply authentication to all routes
router.use(auth);

// Validation middleware
const submitAnswerValidation = [
    body('questionId')
        .isInt({ min: 1 })
        .withMessage('Question ID must be a positive integer'),
    body('userAnswer')
        .isInt({ min: 0 })
        .withMessage('User answer must be a non-negative integer'),
    body('timeSpent')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Time spent must be a non-negative integer'),
    body('sessionId')
        .optional()
        .isString()
        .withMessage('Session ID must be a string'),
    body('confidence')
        .optional()
        .isIn(['low', 'medium', 'high'])
        .withMessage('Confidence must be low, medium, or high'),
    body('notes')
        .optional()
        .isString()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Notes must be less than 500 characters')
];

// Routes
router.post('/submit', submitAnswerValidation, submitAnswer);
router.get('/user/:userId?', getUserProgress);
router.get('/stats/:userId?', getUserStats);
router.get('/session/:sessionId', getSessionProgress);
router.get('/test', testProgressData);

module.exports = router; 