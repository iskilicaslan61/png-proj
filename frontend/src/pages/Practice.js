import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { questionService } from '../services/questionService';
import { progressService } from '../services/progressService';
import { Target, Clock, CheckCircle, XCircle, ArrowRight, ArrowLeft, BookOpen, RefreshCw, Trophy, BarChart3 } from 'lucide-react';

const Practice = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [sessionId] = useState(`session_${Date.now()}`);
  const [startTime, setStartTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionStats, setSessionStats] = useState(null);
  const [lastAnswerResult, setLastAnswerResult] = useState(null);
  const [filters, setFilters] = useState({
    subject: searchParams.get('subject') || '',
    difficulty: searchParams.get('difficulty') || '',
    count: parseInt(searchParams.get('count')) || 10
  });
  const [showFilters, setShowFilters] = useState(!searchParams.get('subject'));

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (filters.subject && !showFilters) {
      fetchQuestions();
    }
  }, [filters, showFilters]);

  const fetchSubjects = async () => {
    try {
      const data = await questionService.getSubjects();
      setSubjects(data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
      setError('Failed to load subjects');
    }
  };

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await questionService.getRandomQuestions(filters);
      setQuestions(data.questions || []);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setStartTime(Date.now());
      setShowFilters(false);
      setSessionComplete(false);
      setSessionStats(null);
      setLastAnswerResult(null);
    } catch (error) {
      console.error('Error fetching questions:', error);
      setError('Failed to load questions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    if (!showResult && !submitting) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleSubmitAnswer = async () => {
    if (selectedAnswer === null || submitting) return;

    setSubmitting(true);
    setError(null);

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    // Debug logging
    console.log('Submitting answer:', {
      questionId: currentQuestion.id,
      userAnswer: selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect: selectedAnswer === currentQuestion.correctAnswer,
      timeSpent,
      sessionId
    });

    try {
      const response = await progressService.submitAnswer({
        questionId: currentQuestion.id,
        userAnswer: selectedAnswer,
        timeSpent,
        sessionId
      });

      console.log('Answer submitted successfully:', response);

      // Use the backend response to determine if answer is correct
      const isCorrect = response.progress.isCorrect;
      console.log('Backend says answer is:', isCorrect ? 'Correct' : 'Incorrect');

      // Store the backend result
      setLastAnswerResult({
        isCorrect,
        correctAnswer: response.progress.correctAnswer,
        userAnswer: selectedAnswer
      });

      setShowResult(true);

      // Check if this is the last question
      if (currentQuestionIndex === questions.length - 1) {
        // Fetch session stats after a short delay
        setTimeout(() => {
          fetchSessionStats();
        }, 1000);
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      setError('Failed to submit answer. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const fetchSessionStats = async () => {
    try {
      const response = await progressService.getSessionProgress(sessionId);
      setSessionStats(response.progress || response);
      setSessionComplete(true);
    } catch (error) {
      console.error('Error fetching session stats:', error);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setLastAnswerResult(null);
      setStartTime(Date.now());
      setError(null);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setLastAnswerResult(null);
      setStartTime(Date.now());
      setError(null);
    }
  };

  const handleNewSession = () => {
    setShowFilters(true);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setError(null);
    setSessionComplete(false);
    setSessionStats(null);
    setLastAnswerResult(null);
    setFilters({
      subject: '',
      difficulty: '',
      count: 10
    });
  };

  const handleViewProgress = () => {
    navigate('/progress');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'badge-success';
      case 'medium': return 'badge-warning';
      case 'hard': return 'badge-error';
      default: return 'badge-secondary';
    }
  };

  const getSubjectIcon = (subject) => {
    const icons = {
      mathematics: '📐',
      physics: '⚡',
      chemistry: '🧪',
      biology: '🧬',
      history: '📚',
      geography: '🌍',
      literature: '📖',
      english: '🔤'
    };
    return icons[subject] || '📝';
  };

  // Show session completion screen
  if (sessionComplete && sessionStats) {
    const correctAnswers = sessionStats.filter(p => p.isCorrect).length;
    const accuracy = Math.round((correctAnswers / sessionStats.length) * 100);
    const totalTime = sessionStats.reduce((sum, p) => {
      // Extract timeSpent from the formatted string or use raw value
      const timeSpent = typeof p.timeSpent === 'string' ?
        parseInt(p.timeSpent.split('m')[0]) * 60 + parseInt(p.timeSpent.split('m')[1].split('s')[0]) :
        p.timeSpent || 0;
      return sum + timeSpent;
    }, 0);
    const avgTime = Math.round(totalTime / sessionStats.length);

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-success-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Practice Session Complete!</h1>
          <p className="text-gray-600">
            {getSubjectIcon(filters.subject)} {filters.subject.charAt(0).toUpperCase() + filters.subject.slice(1)} Practice
          </p>
        </div>

        {/* Session Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary-600 mb-2">{sessionStats.length}</div>
            <p className="text-gray-600">Total Questions</p>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-success-600 mb-2">{correctAnswers}</div>
            <p className="text-gray-600">Correct Answers</p>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-warning-600 mb-2">{accuracy}%</div>
            <p className="text-gray-600">Accuracy</p>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-secondary-600 mb-2">{avgTime}s</div>
            <p className="text-gray-600">Avg Time</p>
          </div>
        </div>

        {/* Question Review */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Question Review</h2>
          <div className="space-y-4">
            {sessionStats.map((progress, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${progress.isCorrect ? 'bg-success-100' : 'bg-error-100'
                    }`}>
                    {progress.isCorrect ? (
                      <CheckCircle className="w-4 h-4 text-success-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-error-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Question {index + 1}</p>
                    <p className="text-sm text-gray-600">
                      Your answer: {String.fromCharCode(65 + progress.userAnswer)} •
                      Correct: {String.fromCharCode(65 + progress.question.correctAnswer)} •
                      Time: {progress.timeSpent}
                    </p>
                  </div>
                </div>
                <span className={`text-sm font-medium ${progress.isCorrect ? 'text-success-600' : 'text-error-600'
                  }`}>
                  {progress.isCorrect ? 'Correct' : 'Incorrect'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleNewSession}
            className="btn-primary flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>New Practice Session</span>
          </button>
          <button
            onClick={handleViewProgress}
            className="btn-secondary flex items-center space-x-2"
          >
            <BarChart3 className="w-4 h-4" />
            <span>View Progress</span>
          </button>
        </div>
      </div>
    );
  }

  // Show subject selection if no questions loaded
  if (showFilters) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Start Practice Session</h1>
          <p className="text-gray-600">Choose a subject and difficulty to begin practicing</p>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Practice Settings</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="label">Subject</label>
              <select
                value={filters.subject}
                onChange={(e) => setFilters(prev => ({ ...prev, subject: e.target.value }))}
                className="input"
                required
              >
                <option value="">Select a subject</option>
                {subjects.map((subject, index) => (
                  <option key={index} value={subject.name}>
                    {getSubjectIcon(subject.name)} {subject.name.charAt(0).toUpperCase() + subject.name.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Difficulty</label>
              <select
                value={filters.difficulty}
                onChange={(e) => setFilters(prev => ({ ...prev, difficulty: e.target.value }))}
                className="input"
              >
                <option value="">All difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="label">Number of Questions</label>
              <select
                value={filters.count}
                onChange={(e) => setFilters(prev => ({ ...prev, count: parseInt(e.target.value) }))}
                className="input"
              >
                <option value={5}>5 questions</option>
                <option value={10}>10 questions</option>
                <option value={15}>15 questions</option>
                <option value={20}>20 questions</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={fetchQuestions}
              disabled={!filters.subject || loading}
              className="btn-primary flex items-center space-x-2"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <Target className="w-4 h-4" />
              )}
              <span>{loading ? 'Loading...' : 'Start Practice'}</span>
            </button>
          </div>
        </div>

        {/* Subject Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {subjects.map((subject, index) => (
            <button
              key={index}
              onClick={() => {
                setFilters(prev => ({ ...prev, subject: subject.name }));
                setTimeout(fetchQuestions, 100);
              }}
              className="card hover:shadow-lg transition-shadow group text-center"
            >
              <div className="text-3xl mb-2">{getSubjectIcon(subject.name)}</div>
              <h3 className="font-medium text-gray-900 capitalize group-hover:text-primary-600">
                {subject.name}
              </h3>
              <p className="text-sm text-gray-600">{subject.count} questions</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No questions available</h3>
        <p className="text-gray-600 mb-4">No questions found for the selected criteria.</p>
        <button
          onClick={handleNewSession}
          className="btn-primary flex items-center space-x-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Choose Different Settings</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Practice Session</h1>
          <p className="text-gray-600">
            {getSubjectIcon(filters.subject)} {filters.subject.charAt(0).toUpperCase() + filters.subject.slice(1)} •
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>Time: {startTime ? Math.floor((Date.now() - startTime) / 1000) : 0}s</span>
          </div>
          <button
            onClick={handleNewSession}
            className="btn-secondary flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>New Session</span>
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-error-50 border border-error-200 rounded-lg p-4">
          <p className="text-error-700">{error}</p>
        </div>
      )}

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question Card */}
      {currentQuestion && (
        <div className="card">
          <div className="mb-6">
            <div className="flex items-center space-x-4 mb-4">
              <span className={`badge ${getDifficultyColor(currentQuestion.difficulty)}`}>
                {currentQuestion.difficulty}
              </span>
              <span className="text-sm text-gray-600 capitalize">{currentQuestion.subject}</span>
            </div>

            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {currentQuestion.title}
            </h2>

            <p className="text-gray-700 mb-6">{currentQuestion.content}</p>
          </div>

          {/* Answer Options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult || submitting}
                className={`w-full p-4 text-left border rounded-lg transition-all ${selectedAnswer === index
                  ? showResult
                    ? lastAnswerResult && lastAnswerResult.isCorrect && index === lastAnswerResult.correctAnswer
                      ? 'border-success-500 bg-success-50'
                      : lastAnswerResult && !lastAnswerResult.isCorrect && index === selectedAnswer
                        ? 'border-error-500 bg-error-50'
                        : index === lastAnswerResult?.correctAnswer
                          ? 'border-success-500 bg-success-50'
                          : 'border-primary-500 bg-primary-50'
                    : 'border-primary-500 bg-primary-50'
                  : showResult && index === lastAnswerResult?.correctAnswer
                    ? 'border-success-500 bg-success-50'
                    : 'border-gray-200 hover:border-gray-300'
                  } ${(showResult || submitting) ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${selectedAnswer === index
                    ? showResult
                      ? lastAnswerResult && lastAnswerResult.isCorrect && index === lastAnswerResult.correctAnswer
                        ? 'bg-success-500 text-white'
                        : lastAnswerResult && !lastAnswerResult.isCorrect && index === selectedAnswer
                          ? 'bg-error-500 text-white'
                          : index === lastAnswerResult?.correctAnswer
                            ? 'bg-success-500 text-white'
                            : 'bg-primary-500 text-white'
                      : 'bg-primary-500 text-white'
                    : showResult && index === lastAnswerResult?.correctAnswer
                      ? 'bg-success-500 text-white'
                      : 'bg-gray-100 text-gray-700'
                    }`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-gray-700">{option}</span>
                  {showResult && lastAnswerResult && index === lastAnswerResult.correctAnswer && (
                    <CheckCircle className="w-5 h-5 text-success-600 ml-auto" />
                  )}
                  {showResult && lastAnswerResult && !lastAnswerResult.isCorrect && selectedAnswer === index && index !== lastAnswerResult.correctAnswer && (
                    <XCircle className="w-5 h-5 text-error-600 ml-auto" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Result */}
          {showResult && lastAnswerResult && (
            <div className="mb-6 p-4 border rounded-lg bg-gray-50">
              <h3 className="font-semibold text-gray-900 mb-2">
                {lastAnswerResult.isCorrect ? 'Correct!' : 'Incorrect'}
              </h3>
              <p className="text-gray-600">
                The correct answer is: <strong>{String.fromCharCode(65 + lastAnswerResult.correctAnswer)}</strong>
              </p>
              {currentQuestion.explanation && (
                <p className="text-gray-600 mt-2">
                  <strong>Explanation:</strong> {currentQuestion.explanation}
                </p>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
              className="btn-secondary flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {!showResult ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null || submitting}
                className="btn-primary flex items-center space-x-2"
              >
                {submitting ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
                <span>{submitting ? 'Submitting...' : 'Submit Answer'}</span>
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex === questions.length - 1}
                className="btn-primary flex items-center space-x-2"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Practice; 