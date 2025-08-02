import React, { useState, useEffect } from 'react';
import { progressService } from '../services/progressService';
import { BarChart3, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Progress = () => {
  const [stats, setStats] = useState(null);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [testResult, setTestResult] = useState(null);

  useEffect(() => {
    fetchProgressData();
  }, []);

  const fetchProgressData = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching progress data...');

      const [statsData, progressData] = await Promise.all([
        progressService.getUserStats(),
        progressService.getUserProgress()
      ]);

      console.log('Stats data received:', statsData);
      console.log('Progress data received:', progressData);

      setStats(statsData);
      setProgress(progressData.progress || []);
    } catch (error) {
      console.error('Error fetching progress data:', error);
      setError(error.message || 'Failed to load progress data');
    } finally {
      setLoading(false);
    }
  };

  const testProgressData = async () => {
    try {
      const result = await progressService.testProgressData();
      setTestResult(result);
      console.log('Test result:', result);
    } catch (error) {
      console.error('Test error:', error);
      setTestResult({ error: error.message });
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'badge-success';
      case 'medium': return 'badge-warning';
      case 'hard': return 'badge-error';
      default: return 'badge-secondary';
    }
  };

  // Prepare data for charts
  const prepareSubjectChartData = () => {
    if (!stats?.bySubject) return [];
    return stats.bySubject.map(subject => ({
      name: subject.subject.charAt(0).toUpperCase() + subject.subject.slice(1),
      accuracy: subject.accuracy,
      correct: subject.correct,
      attempts: subject.attempts,
      avgTime: Math.round(subject.avgTime || 0)
    }));
  };

  const prepareDifficultyChartData = () => {
    if (!stats?.byDifficulty) return [];
    return stats.byDifficulty.map(difficulty => ({
      name: difficulty.difficulty.charAt(0).toUpperCase() + difficulty.difficulty.slice(1),
      accuracy: difficulty.accuracy,
      correct: difficulty.correct,
      attempts: difficulty.attempts
    }));
  };

  const prepareAccuracyOverTimeData = () => {
    if (!progress || progress.length === 0) return [];

    // Group by date and calculate daily accuracy
    const dailyStats = {};
    progress.forEach(item => {
      const date = new Date(item.createdAt).toLocaleDateString();
      if (!dailyStats[date]) {
        dailyStats[date] = { correct: 0, total: 0 };
      }
      dailyStats[date].total++;
      if (item.isCorrect) dailyStats[date].correct++;
    });

    return Object.entries(dailyStats).map(([date, stats]) => ({
      date,
      accuracy: Math.round((stats.correct / stats.total) * 100),
      questions: stats.total
    })).slice(-7); // Last 7 days
  };

  const preparePieChartData = () => {
    if (!stats?.bySubject) return [];
    return stats.bySubject.map(subject => ({
      name: subject.subject.charAt(0).toUpperCase() + subject.subject.slice(1),
      value: subject.attempts
    }));
  };

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Progress</h1>
          <p className="text-gray-600">Track your performance and improvement over time</p>
        </div>

        <div className="card text-center py-12">
          <BarChart3 className="w-12 h-12 text-error-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Progress</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchProgressData}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Your Progress</h1>
        <p className="text-gray-600">Track your performance and improvement over time</p>
      </div>

      {/* Test Button for Debugging */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Debug Progress Data</h2>
            <p className="text-sm text-gray-600">Test the progress data connection</p>
          </div>
          <button
            onClick={testProgressData}
            className="btn-secondary"
          >
            Test Progress Data
          </button>
        </div>
        {testResult && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Test Result:</h3>
            <pre className="text-sm text-gray-600 overflow-auto">
              {JSON.stringify(testResult, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* Overall Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Attempts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.overall?.totalAttempts || 0}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Correct Answers</p>
                <p className="text-2xl font-bold text-gray-900">{stats.overall?.correctAttempts || 0}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-warning-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Accuracy</p>
                <p className="text-2xl font-bold text-gray-900">{stats.overall?.accuracy || 0}%</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-secondary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Time</p>
                <p className="text-2xl font-bold text-gray-900">{Math.round(stats.overall?.avgTimeSpent / 60) || 0}m</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Accuracy Over Time Chart */}
        {prepareAccuracyOverTimeData().length > 0 && (
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Accuracy Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={prepareAccuracyOverTimeData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  formatter={(value, name) => [name === 'accuracy' ? `${value}%` : value, name === 'accuracy' ? 'Accuracy' : 'Questions']}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Subject Performance Chart */}
        {prepareSubjectChartData().length > 0 && (
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance by Subject</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={prepareSubjectChartData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  formatter={(value, name) => [name === 'accuracy' ? `${value}%` : value, name === 'accuracy' ? 'Accuracy' : name]}
                />
                <Legend />
                <Bar dataKey="accuracy" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Subject Distribution Pie Chart */}
      {preparePieChartData().length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Question Distribution by Subject</h2>
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={preparePieChartData()}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {preparePieChartData().map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Questions']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Difficulty Performance Chart */}
      {prepareDifficultyChartData().length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance by Difficulty</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={prepareDifficultyChartData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip
                formatter={(value, name) => [name === 'accuracy' ? `${value}%` : value, name === 'accuracy' ? 'Accuracy' : name]}
              />
              <Legend />
              <Bar dataKey="accuracy" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Performance by Subject (Detailed) */}
      {stats?.bySubject && stats.bySubject.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Detailed Performance by Subject</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.bySubject.map((subject, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900 capitalize">{subject.subject}</h3>
                  <span className="text-lg font-semibold text-gray-900">{subject.accuracy}%</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{subject.correct} correct</span>
                  <span>{subject.attempts} total</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${subject.accuracy}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Performance by Difficulty (Detailed) */}
      {stats?.byDifficulty && stats.byDifficulty.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Detailed Performance by Difficulty</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.byDifficulty.map((difficulty, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className={`badge ${getDifficultyColor(difficulty.difficulty)}`}>
                    {difficulty.difficulty}
                  </span>
                  <span className="text-lg font-semibold text-gray-900">{difficulty.accuracy}%</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{difficulty.correct} correct</span>
                  <span>{difficulty.attempts} total</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${difficulty.accuracy}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {progress.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {progress.slice(0, 10).map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.isCorrect ? 'bg-success-100' : 'bg-error-100'
                    }`}>
                    {item.isCorrect ? (
                      <CheckCircle className="w-4 h-4 text-success-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-error-600" />
                    )}
                  </div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900">{item.question.title}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="capitalize">{item.question.subject}</span>
                      <span>•</span>
                      <span className={`badge ${getDifficultyColor(item.question.difficulty)}`}>
                        {item.question.difficulty}
                      </span>
                      <span>•</span>
                      <span>{item.timeSpent}</span>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(item.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {progress.length === 0 && (
        <div className="card text-center py-12">
          <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No progress data yet</h3>
          <p className="text-gray-600">Start practicing to see your progress here.</p>
        </div>
      )}
    </div>
  );
};

export default Progress; 