import React, { useState, useEffect } from 'react';
import {
    BarChart3,
    TrendingUp,
    Users,
    BookOpen,
    Target,
    Calendar,
    Filter,
    Download
} from 'lucide-react';

const Analytics = () => {
    const [timeRange, setTimeRange] = useState('7d');
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        // Simulate fetching analytics data
        setTimeout(() => {
            const mockStats = {
                overview: {
                    totalUsers: 342,
                    totalQuestions: 1247,
                    totalAttempts: 15420,
                    avgAccuracy: 78.5
                },
                bySubject: [
                    { subject: 'mathematics', attempts: 4200, accuracy: 82, avgTime: 135 },
                    { subject: 'physics', attempts: 3800, accuracy: 76, avgTime: 142 },
                    { subject: 'chemistry', attempts: 3200, accuracy: 79, avgTime: 128 },
                    { subject: 'biology', attempts: 2800, accuracy: 81, avgTime: 118 },
                    { subject: 'history', attempts: 2200, accuracy: 75, avgTime: 95 },
                    { subject: 'geography', attempts: 1800, accuracy: 77, avgTime: 88 },
                    { subject: 'literature', attempts: 1600, accuracy: 83, avgTime: 105 },
                    { subject: 'english', attempts: 1200, accuracy: 85, avgTime: 92 }
                ],
                byDifficulty: [
                    { difficulty: 'easy', attempts: 6200, accuracy: 88, avgTime: 85 },
                    { difficulty: 'medium', attempts: 6200, accuracy: 78, avgTime: 125 },
                    { difficulty: 'hard', attempts: 3020, accuracy: 65, avgTime: 180 }
                ],
                timeSeries: [
                    { date: '2024-01-09', attempts: 120, accuracy: 76 },
                    { date: '2024-01-10', attempts: 145, accuracy: 79 },
                    { date: '2024-01-11', attempts: 132, accuracy: 81 },
                    { date: '2024-01-12', attempts: 168, accuracy: 77 },
                    { date: '2024-01-13', attempts: 189, accuracy: 82 },
                    { date: '2024-01-14', attempts: 156, accuracy: 80 },
                    { date: '2024-01-15', attempts: 178, accuracy: 83 }
                ]
            };
            setStats(mockStats);
            setLoading(false);
        }, 1000);
    }, []);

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

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'easy': return 'text-success-600';
            case 'medium': return 'text-warning-600';
            case 'hard': return 'text-error-600';
            default: return 'text-gray-600';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
                    <p className="text-gray-600">Comprehensive insights and performance metrics</p>
                </div>
                <div className="mt-4 sm:mt-0 flex gap-2">
                    <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="input"
                    >
                        <option value="7d">Last 7 days</option>
                        <option value="30d">Last 30 days</option>
                        <option value="90d">Last 90 days</option>
                        <option value="1y">Last year</option>
                    </select>
                    <button className="btn-secondary flex items-center space-x-2">
                        <Download className="w-4 h-4" />
                        <span>Export</span>
                    </button>
                </div>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Users</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.overview.totalUsers}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Questions</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.overview.totalQuestions}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                            <Target className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Attempts</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.overview.totalAttempts.toLocaleString()}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-secondary-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Avg Accuracy</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.overview.avgAccuracy}%</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Performance by Subject */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance by Subject</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.bySubject.map((subject, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center mb-3">
                                <span className="text-2xl mr-3">{getSubjectIcon(subject.subject)}</span>
                                <div>
                                    <h3 className="font-medium text-gray-900 capitalize">{subject.subject}</h3>
                                    <p className="text-sm text-gray-600">{subject.attempts.toLocaleString()} attempts</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Accuracy</span>
                                    <span className="text-sm font-semibold text-gray-900">{subject.accuracy}%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Avg Time</span>
                                    <span className="text-sm font-semibold text-gray-900">{Math.round(subject.avgTime / 60)}m</span>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                                <div
                                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${subject.accuracy}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Performance by Difficulty */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance by Difficulty</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.byDifficulty.map((difficulty, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-6">
                            <div className="text-center">
                                <h3 className={`text-lg font-semibold capitalize ${getDifficultyColor(difficulty.difficulty)}`}>
                                    {difficulty.difficulty}
                                </h3>
                                <div className="mt-4 space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Attempts</span>
                                        <span className="font-medium">{difficulty.attempts.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Accuracy</span>
                                        <span className="font-medium">{difficulty.accuracy}%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Avg Time</span>
                                        <span className="font-medium">{Math.round(difficulty.avgTime / 60)}m</span>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                                    <div
                                        className={`h-3 rounded-full transition-all duration-300 ${difficulty.difficulty === 'easy' ? 'bg-success-600' :
                                                difficulty.difficulty === 'medium' ? 'bg-warning-600' : 'bg-error-600'
                                            }`}
                                        style={{ width: `${difficulty.accuracy}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Time Series Chart */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Daily Performance Trends</h2>
                <div className="h-64 flex items-end justify-between space-x-2">
                    {stats.timeSeries.map((day, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center">
                            <div className="w-full bg-gray-200 rounded-t-lg relative">
                                <div
                                    className="bg-primary-600 rounded-t-lg transition-all duration-300"
                                    style={{
                                        height: `${(day.attempts / 200) * 100}%`,
                                        minHeight: '20px'
                                    }}
                                ></div>
                            </div>
                            <div className="text-xs text-gray-600 mt-2 text-center">
                                <div className="font-medium">{day.attempts}</div>
                                <div>{day.accuracy}%</div>
                                <div className="text-gray-500">
                                    {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Performing Questions */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Performing Questions</h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-5 h-5 text-success-600" />
                            </div>
                            <div className="ml-4">
                                <p className="font-medium text-gray-900">What is the derivative of x²?</p>
                                <p className="text-sm text-gray-600">Mathematics • Easy</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-medium text-gray-900">95% accuracy</p>
                            <p className="text-sm text-gray-600">1,247 attempts</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-warning-100 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-5 h-5 text-warning-600" />
                            </div>
                            <div className="ml-4">
                                <p className="font-medium text-gray-900">Newton's Second Law of Motion</p>
                                <p className="text-sm text-gray-600">Physics • Medium</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-medium text-gray-900">87% accuracy</p>
                            <p className="text-sm text-gray-600">892 attempts</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-error-100 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-5 h-5 text-error-600" />
                            </div>
                            <div className="ml-4">
                                <p className="font-medium text-gray-900">Complex Chemical Reactions</p>
                                <p className="text-sm text-gray-600">Chemistry • Hard</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-medium text-gray-900">62% accuracy</p>
                            <p className="text-sm text-gray-600">456 attempts</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics; 