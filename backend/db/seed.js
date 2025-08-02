const { User, Question } = require('../models');

const sampleQuestions = [
    // Mathematics Questions
    {
        title: "Quadratic Equation",
        content: "Solve the quadratic equation: x² - 5x + 6 = 0",
        subject: "mathematics",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["x = 2, x = 3", "x = -2, x = -3", "x = 1, x = 6", "x = -1, x = -6"],
        correctAnswer: 0,
        explanation: "Using factoring: x² - 5x + 6 = (x - 2)(x - 3) = 0, so x = 2 or x = 3",
        tags: ["algebra", "quadratic", "factoring"],
        year: 2023
    },
    {
        title: "Pythagorean Theorem",
        content: "In a right triangle, if the legs are 3 and 4 units long, what is the length of the hypotenuse?",
        subject: "mathematics",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["5", "6", "7", "8"],
        correctAnswer: 0,
        explanation: "Using a² + b² = c²: 3² + 4² = 9 + 16 = 25, so c = √25 = 5",
        tags: ["geometry", "pythagorean", "right-triangle"],
        year: 2023
    },
    {
        title: "Linear Function",
        content: "What is the slope of the line y = 2x + 3?",
        subject: "mathematics",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["2", "3", "5", "6"],
        correctAnswer: 0,
        explanation: "In the form y = mx + b, m is the slope. So the slope is 2.",
        tags: ["algebra", "linear", "slope"],
        year: 2023
    },

    // Physics Questions
    {
        title: "Newton's Second Law",
        content: "A 10 kg object experiences a net force of 20 N. What is its acceleration?",
        subject: "physics",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["0.5 m/s²", "2 m/s²", "5 m/s²", "20 m/s²"],
        correctAnswer: 1,
        explanation: "Using F = ma: a = F/m = 20 N / 10 kg = 2 m/s²",
        tags: ["mechanics", "newton", "force"],
        year: 2023
    },
    {
        title: "Kinetic Energy",
        content: "What is the kinetic energy of a 2 kg object moving at 3 m/s?",
        subject: "physics",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["3 J", "6 J", "9 J", "18 J"],
        correctAnswer: 2,
        explanation: "KE = ½mv² = ½ × 2 kg × (3 m/s)² = 9 J",
        tags: ["energy", "kinetic", "mechanics"],
        year: 2023
    },

    // Chemistry Questions
    {
        title: "Chemical Formula",
        content: "What is the chemical formula for water?",
        subject: "chemistry",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["H2O", "CO2", "O2", "H2"],
        correctAnswer: 0,
        explanation: "Water consists of two hydrogen atoms and one oxygen atom: H2O",
        tags: ["molecules", "compounds", "water"],
        year: 2023
    },
    {
        title: "pH Scale",
        content: "A solution with pH = 7 is:",
        subject: "chemistry",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["Acidic", "Basic", "Neutral", "Alkaline"],
        correctAnswer: 2,
        explanation: "pH = 7 indicates a neutral solution. pH < 7 is acidic, pH > 7 is basic.",
        tags: ["acids", "bases", "ph"],
        year: 2023
    },

    // Biology Questions
    {
        title: "Cell Organelles",
        content: "Which organelle is known as the powerhouse of the cell?",
        subject: "biology",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["Nucleus", "Mitochondria", "Golgi apparatus", "Endoplasmic reticulum"],
        correctAnswer: 1,
        explanation: "Mitochondria produce energy through cellular respiration, earning the nickname 'powerhouse of the cell'",
        tags: ["cells", "organelles", "mitochondria"],
        year: 2023
    },
    {
        title: "DNA Structure",
        content: "DNA is a double helix made up of:",
        subject: "biology",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["Nucleotides", "Amino acids", "Fatty acids", "Monosaccharides"],
        correctAnswer: 0,
        explanation: "DNA is composed of nucleotides, which contain a sugar, phosphate, and nitrogenous base",
        tags: ["genetics", "dna", "molecules"],
        year: 2023
    },

    // History Questions
    {
        title: "American Revolution",
        content: "In what year did the American Revolution begin?",
        subject: "history",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["1775", "1776", "1783", "1789"],
        correctAnswer: 0,
        explanation: "The American Revolution began in 1775 with the Battles of Lexington and Concord",
        tags: ["american-history", "revolution", "independence"],
        year: 2023
    },
    {
        title: "World War II",
        content: "Which event marked the beginning of World War II in Europe?",
        subject: "history",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["Pearl Harbor attack", "German invasion of Poland", "D-Day", "Battle of Britain"],
        correctAnswer: 1,
        explanation: "World War II in Europe began with Germany's invasion of Poland on September 1, 1939",
        tags: ["world-war-ii", "germany", "poland"],
        year: 2023
    },

    // Geography Questions
    {
        title: "Continents",
        content: "Which is the largest continent by land area?",
        subject: "geography",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["Africa", "Asia", "North America", "Europe"],
        correctAnswer: 1,
        explanation: "Asia is the largest continent, covering approximately 30% of Earth's land area",
        tags: ["continents", "land-area", "asia"],
        year: 2023
    },
    {
        title: "Climate Zones",
        content: "Which climate zone is characterized by year-round warm temperatures and high rainfall?",
        subject: "geography",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["Tropical", "Temperate", "Polar", "Desert"],
        correctAnswer: 0,
        explanation: "Tropical climate zones have warm temperatures year-round and receive high amounts of rainfall",
        tags: ["climate", "tropical", "weather"],
        year: 2023
    },

    // Literature Questions
    {
        title: "Shakespeare",
        content: "Who wrote 'Romeo and Juliet'?",
        subject: "literature",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"],
        correctAnswer: 0,
        explanation: "Romeo and Juliet was written by William Shakespeare in the late 16th century",
        tags: ["shakespeare", "drama", "tragedy"],
        year: 2023
    },
    {
        title: "Literary Devices",
        content: "What literary device is used in 'The wind whispered through the trees'?",
        subject: "literature",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["Metaphor", "Simile", "Personification", "Alliteration"],
        correctAnswer: 2,
        explanation: "Personification gives human qualities to non-human things. The wind is given the human ability to whisper",
        tags: ["literary-devices", "personification", "figurative-language"],
        year: 2023
    },

    // English Questions
    {
        title: "Parts of Speech",
        content: "In the sentence 'The quick brown fox jumps over the lazy dog', what part of speech is 'quick'?",
        subject: "english",
        difficulty: "easy",
        type: "multiple_choice",
        options: ["Noun", "Verb", "Adjective", "Adverb"],
        correctAnswer: 2,
        explanation: "'Quick' is an adjective that describes the noun 'fox'",
        tags: ["grammar", "parts-of-speech", "adjectives"],
        year: 2023
    },
    {
        title: "Verb Tenses",
        content: "Which tense is used in 'I have been studying for three hours'?",
        subject: "english",
        difficulty: "medium",
        type: "multiple_choice",
        options: ["Present Simple", "Present Continuous", "Present Perfect", "Present Perfect Continuous"],
        correctAnswer: 3,
        explanation: "Present Perfect Continuous is used for actions that started in the past and continue to the present",
        tags: ["grammar", "verb-tenses", "present-perfect"],
        year: 2023
    }
];

const sampleUsers = [
    {
        email: "student@examprephub.com",
        password: "password123",
        firstName: "John",
        lastName: "Student",
        role: "student"
    },
    {
        email: "teacher@examprephub.com",
        password: "password123",
        firstName: "Sarah",
        lastName: "Teacher",
        role: "teacher"
    },
    {
        email: "admin@examprephub.com",
        password: "password123",
        firstName: "Admin",
        lastName: "User",
        role: "admin"
    }
];

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...');

        // Create sample users
        console.log('👥 Creating sample users...');
        for (const userData of sampleUsers) {
            const existingUser = await User.findOne({ where: { email: userData.email } });
            if (!existingUser) {
                await User.create(userData);
                console.log(`   ✅ Created user: ${userData.email}`);
            } else {
                console.log(`   ⏭️  User already exists: ${userData.email}`);
            }
        }

        // Create sample questions
        console.log('📝 Creating sample questions...');
        let createdCount = 0;
        for (const questionData of sampleQuestions) {
            const existingQuestion = await Question.findOne({
                where: {
                    title: questionData.title,
                    subject: questionData.subject
                }
            });

            if (!existingQuestion) {
                await Question.create(questionData);
                createdCount++;
                console.log(`   ✅ Created question: ${questionData.title}`);
            } else {
                console.log(`   ⏭️  Question already exists: ${questionData.title}`);
            }
        }

        console.log('✅ Database seeding completed successfully!');
        console.log(`📊 Summary:`);
        console.log(`   - Users: ${sampleUsers.length} (${sampleUsers.length} created/checked)`);
        console.log(`   - Questions: ${sampleQuestions.length} (${createdCount} created)`);
        console.log('');
        console.log('🔑 Test Accounts:');
        console.log('   Student: student@examprephub.com / password123');
        console.log('   Teacher: teacher@examprephub.com / password123');
        console.log('   Admin: admin@examprephub.com / password123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Database seeding failed:', error);
        process.exit(1);
    }
};

// Run seeding if called directly
if (require.main === module) {
    seedDatabase();
}

module.exports = seedDatabase; 