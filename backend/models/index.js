const User = require('./User');
const Question = require('./Question');
const Progress = require('./Progress');

// Define associations
User.hasMany(Progress, {
    foreignKey: 'userId',
    as: 'progress'
});

Progress.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

Question.hasMany(Progress, {
    foreignKey: 'questionId',
    as: 'attempts'
});

Progress.belongsTo(Question, {
    foreignKey: 'questionId',
    as: 'question'
});

module.exports = {
    User,
    Question,
    Progress
}; 