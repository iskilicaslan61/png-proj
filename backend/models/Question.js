const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/config');

const Question = sequelize.define('Question', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    subject: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isIn: [['mathematics', 'physics', 'chemistry', 'biology', 'history', 'geography', 'literature', 'english']]
        }
    },
    difficulty: {
        type: DataTypes.ENUM('easy', 'medium', 'hard'),
        allowNull: false,
        defaultValue: 'medium'
    },
    type: {
        type: DataTypes.ENUM('multiple_choice', 'true_false', 'fill_blank'),
        allowNull: false,
        defaultValue: 'multiple_choice'
    },
    options: {
        type: DataTypes.JSONB,
        allowNull: false,
        validate: {
            isValidOptions(value) {
                if (!Array.isArray(value) || value.length < 2) {
                    throw new Error('Options must be an array with at least 2 items');
                }
            }
        }
    },
    correctAnswer: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'correct_answer',
        validate: {
            isValidAnswer(value) {
                if (value < 0 || value >= this.options?.length) {
                    throw new Error('Correct answer must be a valid option index');
                }
            }
        }
    },
    explanation: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    tags: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: []
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            min: 2000,
            max: new Date().getFullYear()
        }
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        field: 'is_active'
    },
    timesAnswered: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'times_answered'
    },
    timesCorrect: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'times_correct'
    }
}, {
    tableName: 'questions',
    indexes: [
        {
            fields: ['subject']
        },
        {
            fields: ['difficulty']
        },
        {
            fields: ['subject', 'difficulty']
        },
        {
            fields: ['tags']
        }
    ]
});

// Instance method to get success rate
Question.prototype.getSuccessRate = function () {
    if (this.timesAnswered === 0) return 0;
    return Math.round((this.timesCorrect / this.timesAnswered) * 100);
};

// Instance method to get correct answer text
Question.prototype.getCorrectAnswerText = function () {
    return this.options[this.correctAnswer];
};

// Instance method to check if answer is correct
Question.prototype.isCorrectAnswer = function (answerIndex) {
    return answerIndex === this.correctAnswer;
};

// Instance method to get question summary
Question.prototype.getSummary = function () {
    return {
        id: this.id,
        title: this.title,
        subject: this.subject,
        difficulty: this.difficulty,
        type: this.type,
        successRate: this.getSuccessRate(),
        timesAnswered: this.timesAnswered
    };
};

module.exports = Question; 