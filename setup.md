# ExamPrepHub MVP Setup Guide 🚀

## Prerequisites

- **Node.js** (v16 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**

## Quick Start

### 1. Database Setup

```bash
# Install PostgreSQL (if not already installed)
# Windows: Download from https://www.postgresql.org/download/windows/
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql postgresql-contrib

# Create database
createdb exam_prep_hub

# Or using psql
psql -U postgres
CREATE DATABASE exam_prep_hub;
\q
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file with your database credentials
# Update DB_PASSWORD to: 21062019

# Setup database and seed data
npm run db:setup
npm run db:seed

# Start development server
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## Test Accounts

### Student Account
- **Email:** student@example.com
- **Password:** password123
- **Role:** student

### Teacher Account
- **Email:** teacher@example.com
- **Password:** password123
- **Role:** teacher

### Admin Account
- **Email:** admin@example.com
- **Password:** password123
- **Role:** admin

## Features Implemented ✅

### 🔐 Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control (student, teacher, admin)
- Protected routes
- Password hashing with bcrypt

### 👨‍🎓 Student Features
- **Dashboard:** Personal progress overview, quick stats, recent activity
- **Questions:** Browse and search question bank by subject/difficulty
- **Practice:** Interactive quiz sessions with immediate feedback
- **Progress:** Detailed performance analytics and statistics
- **Profile:** View and update personal information

### 👨‍🏫 Teacher Features
- **Dashboard:** Student overview, question management, recent activity
- **Students:** View and monitor student progress and performance
- **Questions:** Browse existing questions and create new ones
- **Create Question:** Comprehensive question creation form
- **Analytics:** Detailed reports and performance metrics

### 🛡️ Admin Features
- **Dashboard:** System overview, user management, system health
- **Users:** Full user administration and management
- **System:** Configuration and settings management
- **Analytics:** Platform-wide insights and statistics

### 📊 Analytics & Reporting
- Performance by subject and difficulty
- Time series data and trends
- Top performing questions
- Student progress tracking
- System-wide statistics

### 🎨 UI/UX Features
- Responsive design with Tailwind CSS
- Modern, clean interface
- Loading states and error handling
- Form validation
- Role-based navigation
- Interactive charts and visualizations

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Questions
- `GET /api/questions` - Get questions with filters
- `GET /api/questions/:id` - Get specific question
- `GET /api/questions/subject/:subject` - Get questions by subject
- `GET /api/questions/subjects/list` - Get all subjects
- `GET /api/questions/stats/overview` - Get question statistics
- `GET /api/questions/random/practice` - Get random questions for practice

### Progress
- `POST /api/progress/submit` - Submit answer
- `GET /api/progress/user/:userId?` - Get user progress
- `GET /api/progress/stats/:userId?` - Get user statistics
- `GET /api/progress/session/:sessionId` - Get session progress

## Role-Based Navigation

### Student Navigation
- Home
- Dashboard (personal stats)
- Questions (browse)
- Practice (quiz sessions)
- Progress (personal analytics)
- Profile

### Teacher Navigation
- Home
- Dashboard (student overview)
- Students (manage students)
- Questions (browse & create)
- Create Question (add new questions)
- Analytics (detailed reports)
- Profile

### Admin Navigation
- Home
- Dashboard (system overview)
- Students (student management)
- Questions (question management)
- Create Question (add questions)
- Analytics (system analytics)
- Users (user administration)
- System (system settings)
- Profile

## Database Schema

### Users Table
- `id` (Primary Key)
- `email` (Unique)
- `password` (Hashed)
- `firstName`
- `lastName`
- `role` (student/teacher/admin)
- `isActive`
- `lastLoginAt`

### Questions Table
- `id` (Primary Key)
- `title`
- `content`
- `subject`
- `difficulty` (easy/medium/hard)
- `type` (multiple_choice/true_false/fill_blank)
- `options` (JSONB)
- `correctAnswer`
- `explanation`
- `tags`
- `year`
- `isActive`
- `timesAnswered`
- `timesCorrect`

### Progress Table
- `id` (Primary Key)
- `userId` (Foreign Key)
- `questionId` (Foreign Key)
- `userAnswer`
- `isCorrect`
- `timeSpent`
- `sessionId`
- `attemptNumber`
- `confidence`
- `notes`

## Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
# Windows: Check Services
# macOS: brew services list
# Ubuntu: sudo systemctl status postgresql

# Test connection
psql -U postgres -d exam_prep_hub
```

### Port Conflicts
```bash
# Check if ports are in use
# Backend: 5000
# Frontend: 3000

# Kill process on port
# Windows: netstat -ano | findstr :5000
# macOS/Linux: lsof -ti:5000 | xargs kill -9
```

### Node Modules Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Project Structure

```
exam-prep-hub/
├── frontend/                 # React + Tailwind app
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Questions.js
│   │   │   ├── Practice.js
│   │   │   ├── Progress.js
│   │   │   ├── Profile.js
│   │   │   ├── Students.js
│   │   │   ├── Analytics.js
│   │   │   └── CreateQuestion.js
│   │   ├── contexts/       # React Context providers
│   │   ├── services/       # API service functions
│   │   └── index.js
│   ├── tailwind.config.js
│   └── package.json
├── backend/                 # Node.js + Express REST API
│   ├── controllers/        # Request handlers
│   ├── routes/            # API route definitions
│   ├── models/            # Sequelize models
│   ├── middleware/        # Custom middleware
│   ├── db/               # Database setup and seeding
│   ├── server.js         # Main application file
│   └── package.json
├── infrastructure/        # Terraform code (for later)
├── .github/workflows/     # GitHub Actions (for later)
├── README.md
└── setup.md
```

## Next Steps (Future Development)

### 🚀 Infrastructure & Deployment
- AWS EC2 for backend hosting
- AWS RDS for PostgreSQL
- AWS S3 for static frontend hosting
- CloudFront for CDN
- Route 53 for domain management

### 🔄 CI/CD Pipeline
- GitHub Actions workflows
- Automated testing
- Deployment automation
- Environment management

### 📈 Advanced Features
- Real-time notifications
- Advanced analytics dashboard
- Question import/export
- Bulk user management
- Email notifications
- Mobile app development

### 🔒 Security Enhancements
- Rate limiting
- Input sanitization
- CORS configuration
- Security headers
- API documentation

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the console logs for errors
3. Verify database connection and credentials
4. Ensure all dependencies are installed

---

**Happy coding! 🎉** 