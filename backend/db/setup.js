const { sequelize, testConnection } = require('./config');
const { User, Question, Progress } = require('../models');

const setupDatabase = async () => {
    try {
        console.log('🔌 Testing database connection...');
        await testConnection();

        console.log('🔄 Syncing database models...');
        await sequelize.sync({ force: false, alter: true });

        console.log('✅ Database setup completed successfully!');
        console.log('📊 Tables created/updated:');
        console.log('   - users');
        console.log('   - questions');
        console.log('   - progress');

        // Check if we need to seed data
        const userCount = await User.count();
        const questionCount = await Question.count();

        if (userCount === 0 && questionCount === 0) {
            console.log('🌱 No data found. Run "npm run db:seed" to populate with sample data.');
        } else {
            console.log(`📈 Current data: ${userCount} users, ${questionCount} questions`);
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Database setup failed:', error);
        process.exit(1);
    }
};

// Run setup if called directly
if (require.main === module) {
    setupDatabase();
}

module.exports = setupDatabase; 