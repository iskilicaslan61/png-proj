const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/config');

const Progress = sequelize.define('Progress', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'user_id',
        references: {
            model: 'users',
            key: 'id'
        }
    },
    questionId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'question_id',
        references: {
            model: 'questions',
            key: 'id'
        }
    },
    userAnswer: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'user_answer'
    },
    isCorrect: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'is_correct'
    },
    timeSpent: {
        type: DataTypes.INTEGER, // in seconds
        allowNull: true,
        field: 'time_spent'
    },
    sessionId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'session_id'
    },
    attemptNumber: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        field: 'attempt_number'
    },
    confidence: {
        type: DataTypes.ENUM('low', 'medium', 'high'),
        allowNull: true
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'progress',
    indexes: [
        {
            fields: ['user_id']
        },
        {
            fields: ['question_id']
        },
        {
            fields: ['user_id', 'question_id']
        },
        {
            fields: ['session_id']
        },
        {
            fields: ['created_at']
        }
    ]
});

// Instance method to get answer status
Progress.prototype.getStatus = function () {
    return this.isCorrect ? 'correct' : 'incorrect';
};

// Instance method to get time spent in readable format
Progress.prototype.getTimeSpentFormatted = function () {
    if (!this.timeSpent) return 'N/A';
    const minutes = Math.floor(this.timeSpent / 60);
    const seconds = this.timeSpent % 60;
    return `${minutes}m ${seconds}s`;
};

module.exports = Progress; 