const { Progress, Question, User } = require('../models');
const { validationResult } = require('express-validator');

// Submit an answer
const submitAnswer = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                error: 'Validation failed',
                details: errors.array()
            });
        }

        const { questionId, userAnswer, timeSpent, sessionId, confidence, notes } = req.body;
        const userId = req.user.id;

        // Get the question
        const question = await Question.findByPk(questionId);
        if (!question) {
            return res.status(404).json({
                error: 'Question not found'
            });
        }

        // Check if answer is valid
        if (userAnswer < 0 || userAnswer >= question.options.length) {
            return res.status(400).json({
                error: 'Invalid answer option'
            });
        }

        // Check if answer is correct
        const isCorrect = question.isCorrectAnswer(userAnswer);

        // Create progress record
        const progress = await Progress.create({
            userId,
            questionId,
            userAnswer,
            isCorrect,
            timeSpent,
            sessionId,
            confidence,
            notes
        });

        // Update question statistics
        await question.update({
            timesAnswered: question.timesAnswered + 1,
            timesCorrect: question.timesCorrect + (isCorrect ? 1 : 0)
        });

        // Get the correct answer for response
        const correctAnswer = question.correctAnswer;
        const correctAnswerText = question.getCorrectAnswerText();

        res.status(201).json({
            message: 'Answer submitted successfully',
            progress: {
                id: progress.id,
                isCorrect,
                userAnswer,
                correctAnswer,
                correctAnswerText,
                timeSpent: progress.getTimeSpentFormatted(),
                explanation: question.explanation
            }
        });
    } catch (error) {
        console.error('Submit answer error:', error);
        res.status(500).json({
            error: 'Failed to submit answer'
        });
    }
};

// Get user progress
const getUserProgress = async (req, res) => {
    try {
        const userId = req.params.userId || req.user.id;
        const { subject, difficulty, limit = 50, offset = 0 } = req.query;

        // Verify user can access this progress
        if (req.params.userId && req.user.id !== parseInt(req.params.userId) && req.user.role !== 'admin') {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const whereClause = { userId };

        // Add filters if provided
        if (subject || difficulty) {
            whereClause['$question.subject$'] = subject;
            whereClause['$question.difficulty$'] = difficulty;
        }

        const progress = await Progress.findAndCountAll({
            where: whereClause,
            include: [{
                model: Question,
                as: 'question',
                attributes: ['id', 'title', 'subject', 'difficulty', 'type', 'options']
            }],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        const formattedProgress = progress.rows.map(p => ({
            id: p.id,
            questionId: p.questionId,
            userAnswer: p.userAnswer,
            isCorrect: p.isCorrect,
            timeSpent: p.getTimeSpentFormatted(),
            createdAt: p.createdAt,
            question: {
                ...p.question.toJSON(),
                correctAnswer: p.question.correctAnswer,
                correctAnswerText: p.question.getCorrectAnswerText()
            }
        }));

        res.json({
            progress: formattedProgress,
            total: progress.count,
            limit: parseInt(limit),
            offset: parseInt(offset)
        });
    } catch (error) {
        console.error('Get user progress error:', error);
        res.status(500).json({
            error: 'Failed to fetch user progress'
        });
    }
};

// Get user statistics
const getUserStats = async (req, res) => {
    try {
        const userId = req.params.userId || req.user.id;

        // Verify user can access this data
        if (req.params.userId && req.user.id !== parseInt(req.params.userId) && req.user.role !== 'admin') {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        // Get overall stats
        const overallStats = await Progress.findAll({
            where: { userId },
            attributes: [
                [Progress.sequelize.fn('COUNT', Progress.sequelize.col('id')), 'totalAttempts'],
                [Progress.sequelize.fn('SUM', Progress.sequelize.cast(Progress.sequelize.col('is_correct'), 'int')), 'correctAttempts'],
                [Progress.sequelize.fn('AVG', Progress.sequelize.col('time_spent')), 'avgTimeSpent']
            ]
        });

        // Get stats by subject using raw query for better compatibility
        const subjectStats = await Progress.sequelize.query(`
            SELECT 
                q.subject,
                COUNT(p.id) as attempts,
                SUM(CAST(p."is_correct" AS INTEGER)) as correct,
                AVG(p."time_spent") as avgTime
            FROM progress p
            JOIN questions q ON p."question_id" = q.id
            WHERE p."user_id" = :userId
            GROUP BY q.subject
            ORDER BY q.subject ASC
        `, {
            replacements: { userId },
            type: Progress.sequelize.QueryTypes.SELECT
        });

        // Get stats by difficulty using raw query
        const difficultyStats = await Progress.sequelize.query(`
            SELECT 
                q.difficulty,
                COUNT(p.id) as attempts,
                SUM(CAST(p."is_correct" AS INTEGER)) as correct,
                AVG(p."time_spent") as avgTime
            FROM progress p
            JOIN questions q ON p."question_id" = q.id
            WHERE p."user_id" = :userId
            GROUP BY q.difficulty
            ORDER BY q.difficulty ASC
        `, {
            replacements: { userId },
            type: Progress.sequelize.QueryTypes.SELECT
        });

        // Get recent activity
        const recentActivity = await Progress.findAll({
            where: { userId },
            include: [{
                model: Question,
                as: 'question',
                attributes: ['title', 'subject', 'difficulty']
            }],
            limit: 10,
            order: [['createdAt', 'DESC']]
        });

        const stats = {
            overall: {
                totalAttempts: parseInt(overallStats[0]?.dataValues.totalAttempts) || 0,
                correctAttempts: parseInt(overallStats[0]?.dataValues.correctAttempts) || 0,
                accuracy: overallStats[0]?.dataValues.totalAttempts > 0
                    ? Math.round((overallStats[0].dataValues.correctAttempts / overallStats[0].dataValues.totalAttempts) * 100)
                    : 0,
                avgTimeSpent: Math.round(overallStats[0]?.dataValues.avgTimeSpent) || 0
            },
            bySubject: subjectStats.map(stat => ({
                subject: stat.subject,
                attempts: parseInt(stat.attempts),
                correct: parseInt(stat.correct),
                accuracy: Math.round((stat.correct / stat.attempts) * 100),
                avgTime: Math.round(stat.avgTime) || 0
            })),
            byDifficulty: difficultyStats.map(stat => ({
                difficulty: stat.difficulty,
                attempts: parseInt(stat.attempts),
                correct: parseInt(stat.correct),
                accuracy: Math.round((stat.correct / stat.attempts) * 100),
                avgTime: Math.round(stat.avgTime) || 0
            })),
            recentActivity: recentActivity.map(activity => ({
                id: activity.id,
                isCorrect: activity.isCorrect,
                timeSpent: activity.getTimeSpentFormatted(),
                createdAt: activity.createdAt,
                question: {
                    title: activity.question.title,
                    subject: activity.question.subject,
                    difficulty: activity.question.difficulty
                }
            }))
        };

        res.json(stats);
    } catch (error) {
        console.error('Get user stats error:', error);
        res.status(500).json({
            error: 'Failed to fetch user statistics'
        });
    }
};

// Get session progress
const getSessionProgress = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const userId = req.user.id;

        const sessionProgress = await Progress.findAll({
            where: { sessionId, userId },
            include: [{
                model: Question,
                as: 'question',
                attributes: ['id', 'title', 'subject', 'difficulty', 'type', 'options', 'explanation']
            }],
            order: [['createdAt', 'ASC']]
        });

        if (sessionProgress.length === 0) {
            return res.status(404).json({
                error: 'Session not found'
            });
        }

        const totalQuestions = sessionProgress.length;
        const correctAnswers = sessionProgress.filter(p => p.isCorrect).length;
        const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
        const totalTime = sessionProgress.reduce((sum, p) => sum + (p.timeSpent || 0), 0);

        const formattedProgress = sessionProgress.map(p => ({
            id: p.id,
            questionId: p.questionId,
            userAnswer: p.userAnswer,
            isCorrect: p.isCorrect,
            timeSpent: p.getTimeSpentFormatted(),
            createdAt: p.createdAt,
            question: {
                ...p.question.toJSON(),
                correctAnswer: p.question.correctAnswer,
                correctAnswerText: p.question.getCorrectAnswerText()
            }
        }));

        res.json({
            sessionId,
            summary: {
                totalQuestions,
                correctAnswers,
                accuracy,
                totalTime: Math.round(totalTime / 60) + 'm ' + (totalTime % 60) + 's'
            },
            progress: formattedProgress
        });
    } catch (error) {
        console.error('Get session progress error:', error);
        res.status(500).json({
            error: 'Failed to fetch session progress'
        });
    }
};

// Test endpoint to verify progress data
const testProgressData = async (req, res) => {
    try {
        const userId = req.user.id;

        // Simple count query
        const totalProgress = await Progress.count({ where: { userId } });
        const totalQuestions = await Question.count();

        res.json({
            message: 'Progress data test',
            userId,
            totalProgress,
            totalQuestions,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Test progress data error:', error);
        res.status(500).json({
            error: 'Failed to test progress data'
        });
    }
};

module.exports = {
    submitAnswer,
    getUserProgress,
    getUserStats,
    getSessionProgress,
    testProgressData
}; 