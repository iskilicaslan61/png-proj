const { Op } = require('sequelize');
const { Question } = require('../models');

// Get all questions with filters
const getQuestions = async (req, res) => {
    try {
        const {
            subject,
            difficulty,
            type,
            limit = 20,
            offset = 0,
            search,
            tags,
            year
        } = req.query;

        // Build where clause
        const whereClause = { isActive: true };

        if (subject) {
            whereClause.subject = subject;
        }

        if (difficulty) {
            whereClause.difficulty = difficulty;
        }

        if (type) {
            whereClause.type = type;
        }

        if (year) {
            whereClause.year = parseInt(year);
        }

        if (search) {
            whereClause[Op.or] = [
                { title: { [Op.iLike]: `%${search}%` } },
                { content: { [Op.iLike]: `%${search}%` } }
            ];
        }

        if (tags) {
            const tagArray = tags.split(',').map(tag => tag.trim());
            whereClause.tags = { [Op.overlap]: tagArray };
        }

        // Execute query
        const questions = await Question.findAndCountAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']],
            attributes: [
                'id', 'title', 'content', 'subject', 'difficulty', 'type',
                'options', 'tags', 'year', 'timesAnswered', 'timesCorrect'
            ]
        });

        // Calculate success rates
        const questionsWithStats = questions.rows.map(question => ({
            ...question.toJSON(),
            successRate: question.getSuccessRate()
        }));

        res.json({
            questions: questionsWithStats,
            total: questions.count,
            limit: parseInt(limit),
            offset: parseInt(offset),
            hasMore: questions.count > parseInt(offset) + questionsWithStats.length
        });
    } catch (error) {
        console.error('Get questions error:', error);
        res.status(500).json({
            error: 'Failed to fetch questions'
        });
    }
};

// Get single question by ID
const getQuestionById = async (req, res) => {
    try {
        const { id } = req.params;
        const question = await Question.findByPk(id, {
            where: { isActive: true }
        });

        if (!question) {
            return res.status(404).json({
                error: 'Question not found'
            });
        }

        const questionData = {
            ...question.toJSON(),
            successRate: question.getSuccessRate()
        };

        res.json(questionData);
    } catch (error) {
        console.error('Get question error:', error);
        res.status(500).json({
            error: 'Failed to fetch question'
        });
    }
};

// Get questions by subject
const getQuestionsBySubject = async (req, res) => {
    try {
        const { subject } = req.params;
        const { difficulty, limit = 10 } = req.query;

        const whereClause = {
            subject,
            isActive: true
        };

        if (difficulty) {
            whereClause.difficulty = difficulty;
        }

        const questions = await Question.findAll({
            where: whereClause,
            limit: parseInt(limit),
            order: [['timesAnswered', 'DESC']],
            attributes: [
                'id', 'title', 'content', 'subject', 'difficulty', 'type',
                'options', 'tags', 'year', 'timesAnswered', 'timesCorrect'
            ]
        });

        const questionsWithStats = questions.map(question => ({
            ...question.toJSON(),
            successRate: question.getSuccessRate()
        }));

        res.json({
            subject,
            questions: questionsWithStats,
            total: questionsWithStats.length
        });
    } catch (error) {
        console.error('Get questions by subject error:', error);
        res.status(500).json({
            error: 'Failed to fetch questions by subject'
        });
    }
};

// Get available subjects
const getSubjects = async (req, res) => {
    try {
        const subjects = await Question.findAll({
            attributes: [
                'subject',
                [Question.sequelize.fn('COUNT', Question.sequelize.col('id')), 'count']
            ],
            where: { isActive: true },
            group: ['subject'],
            order: [['subject', 'ASC']]
        });

        const subjectStats = subjects.map(subject => ({
            name: subject.subject,
            count: parseInt(subject.dataValues.count)
        }));

        res.json(subjectStats);
    } catch (error) {
        console.error('Get subjects error:', error);
        res.status(500).json({
            error: 'Failed to fetch subjects'
        });
    }
};

// Get question statistics
const getQuestionStats = async (req, res) => {
    try {
        const stats = await Question.findAll({
            attributes: [
                'subject',
                'difficulty',
                [Question.sequelize.fn('COUNT', Question.sequelize.col('id')), 'totalQuestions'],
                [Question.sequelize.fn('SUM', Question.sequelize.col('timesAnswered')), 'totalAttempts'],
                [Question.sequelize.fn('SUM', Question.sequelize.col('timesCorrect')), 'totalCorrect']
            ],
            where: { isActive: true },
            group: ['subject', 'difficulty'],
            order: [['subject', 'ASC'], ['difficulty', 'ASC']]
        });

        const formattedStats = stats.map(stat => ({
            subject: stat.subject,
            difficulty: stat.difficulty,
            totalQuestions: parseInt(stat.dataValues.totalQuestions),
            totalAttempts: parseInt(stat.dataValues.totalAttempts) || 0,
            totalCorrect: parseInt(stat.dataValues.totalCorrect) || 0,
            successRate: stat.dataValues.totalAttempts > 0
                ? Math.round((stat.dataValues.totalCorrect / stat.dataValues.totalAttempts) * 100)
                : 0
        }));

        res.json(formattedStats);
    } catch (error) {
        console.error('Get question stats error:', error);
        res.status(500).json({
            error: 'Failed to fetch question statistics'
        });
    }
};

// Get random questions for practice
const getRandomQuestions = async (req, res) => {
    try {
        const { subject, difficulty, count = 10 } = req.query;

        const whereClause = { isActive: true };

        if (subject) {
            whereClause.subject = subject;
        }

        if (difficulty) {
            whereClause.difficulty = difficulty;
        }

        const questions = await Question.findAll({
            where: whereClause,
            limit: parseInt(count),
            order: Question.sequelize.random(),
            attributes: [
                'id', 'title', 'content', 'subject', 'difficulty', 'type',
                'options', 'tags', 'year'
            ]
        });

        res.json({
            questions,
            count: questions.length
        });
    } catch (error) {
        console.error('Get random questions error:', error);
        res.status(500).json({
            error: 'Failed to fetch random questions'
        });
    }
};

module.exports = {
    getQuestions,
    getQuestionById,
    getQuestionsBySubject,
    getSubjects,
    getQuestionStats,
    getRandomQuestions
}; 