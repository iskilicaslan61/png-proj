# ExamPrepHub 🎓

A comprehensive online platform where students can browse past national exam questions, practice additional quizzes, and track their progress.

## 🚀 Features

- **Question Browser**: Browse questions by subject and difficulty level
- **Practice Mode**: Interactive quiz sessions with instant feedback
- **Progress Tracking**: Monitor your performance across subjects
- **User Authentication**: Secure login/register system
- **Responsive Design**: Works seamlessly on desktop and mobile

## 🏗️ Architecture

### Frontend
- **React 18** with modern hooks and functional components
- **Tailwind CSS** for beautiful, responsive UI
- **React Router** for navigation
- **Axios** for API communication

### Backend
- **Node.js** with **Express.js** framework
- **PostgreSQL** database with **Sequelize** ORM
- **JWT** authentication
- **RESTful API** design

### Database Schema
- `users` - User accounts and authentication
- `questions` - Exam questions with metadata
- `answers` - User submitted answers
- `progress` - User performance tracking

## 📁 Project Structure

```
exam-prep-hub/
├── frontend/               # React + Tailwind app
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API calls
│   │   └── utils/         # Helper functions
│   └── package.json
│
├── backend/                # Node.js + Express REST API
│   ├── controllers/       # Request handlers
│   ├── routes/           # API routes
│   ├── models/           # Database models
│   ├── middleware/       # Custom middleware
│   ├── db/              # Database config & seed data
│   └── server.js        # Main server file
│
└── README.md
```

## 🛠️ Local Development Setup

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run db:setup
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Database Setup
1. Create a PostgreSQL database
2. Update the `.env` file in the backend directory
3. Run `npm run db:setup` to create tables and seed data

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd exam-prep-hub
   ```

2. **Start the backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Start the frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Questions
- `GET /api/questions` - Get all questions (with filters)
- `GET /api/questions/:id` - Get specific question
- `GET /api/questions/subjects` - Get available subjects

### Progress
- `POST /api/progress` - Submit answer
- `GET /api/progress/:userId` - Get user progress
- `GET /api/progress/stats/:userId` - Get user statistics

## 🎨 UI Components

The frontend includes reusable components:
- `Header` - Navigation and user menu
- `QuestionCard` - Display individual questions
- `QuizSession` - Interactive quiz interface
- `ProgressChart` - Visual progress tracking
- `AuthForm` - Login/Register forms

## 🔧 Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=examprephub
DB_USER=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
PORT=5000
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📦 Deployment

This project is designed to be easily deployable to AWS with:
- S3 for frontend static hosting
- EC2 for backend API
- RDS for PostgreSQL database
- CloudFront for CDN (optional)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ for students preparing for their exams** 