import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { progressService } from '../services/progressService';
import { questionService } from '../services/questionService';
import {
    BarChart3,
    Target,
    TrendingUp,
    Clock,
    BookOpen,
    CheckCircle,
    XCircle,
    ArrowRight,
    Calendar,
    Award,
    Users,
    Plus,
    Settings,
    Shield
} from 'lucide-react';

// Student Dashboard Component
const StudentDashboard = ({ user, stats, recentActivity, subjects }) => {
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

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
                <h1 className="text-2xl font-bold mb-2">
                    Welcome back, {user?.firstName}! 👋
                </h1>
                <p className="text-primary-100">
                    Ready to continue your exam preparation journey?
                </p>
            </div>

            {/* Quick Stats */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="card">
                        <div className="flex items-center">
                            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                <Target className="w-6 h-6 text-primary-600" />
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

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/practice" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                            <Target className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">Start Practice</h3>
                            <p className="text-gray-600">Begin a new practice session</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
                    </div>
                </Link>

                <Link to="/questions" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center group-hover:bg-success-200 transition-colors">
                            <BookOpen className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">Browse Questions</h3>
                            <p className="text-gray-600">Explore question bank</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-success-600 transition-colors" />
                    </div>
                </Link>

                <Link to="/progress" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center group-hover:bg-warning-200 transition-colors">
                            <BarChart3 className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">View Progress</h3>
                            <p className="text-gray-600">Check your performance</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-warning-600 transition-colors" />
                    </div>
                </Link>
            </div>

            {/* Quick Subject Practice */}
            {subjects.length > 0 && (
                <div className="card">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Practice by Subject</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {subjects.slice(0, 8).map((subject, index) => (
                            <Link
                                key={index}
                                to={`/practice?subject=${subject.name}`}
                                className="group p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-center"
                            >
                                <div className="text-3xl mb-2">{getSubjectIcon(subject.name)}</div>
                                <h3 className="font-medium text-gray-900 capitalize group-hover:text-primary-600">
                                    {subject.name}
                                </h3>
                                <p className="text-sm text-gray-600">{subject.count} questions</p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Performance by Subject */}
            {stats?.bySubject && stats.bySubject.length > 0 && (
                <div className="card">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance by Subject</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {stats.bySubject.map((subject, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center mb-3">
                                    <span className="text-2xl mr-3">{getSubjectIcon(subject.subject)}</span>
                                    <div>
                                        <h3 className="font-medium text-gray-900 capitalize">{subject.subject}</h3>
                                        <p className="text-sm text-gray-600">{subject.attempts} attempts</p>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-semibold text-gray-900">{subject.accuracy}%</span>
                                    <span className="text-sm text-gray-600">{subject.correct}/{subject.attempts}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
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

            {/* Recent Activity */}
            {recentActivity.length > 0 && (
                <div className="card">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
                    <div className="space-y-4">
                        {recentActivity.map((activity, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activity.isCorrect ? 'bg-success-100' : 'bg-error-100'
                                        }`}>
                                        {activity.isCorrect ? (
                                            <CheckCircle className="w-4 h-4 text-success-600" />
                                        ) : (
                                            <XCircle className="w-4 h-4 text-error-600" />
                                        )}
                                    </div>
                                    <div className="ml-4">
                                        <p className="font-medium text-gray-900">{activity.question.title}</p>
                                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                                            <span className="capitalize">{activity.question.subject}</span>
                                            <span>•</span>
                                            <span className={`badge ${getDifficultyColor(activity.question.difficulty)}`}>
                                                {activity.question.difficulty}
                                            </span>
                                            <span>•</span>
                                            <span>{activity.timeSpent}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-500">
                                    {new Date(activity.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Available Subjects */}
            {subjects.length > 0 && (
                <div className="card">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Available Subjects</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {subjects.map((subject, index) => (
                            <Link
                                key={index}
                                to={`/questions?subject=${subject.name}`}
                                className="group p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
                            >
                                <div className="text-center">
                                    <div className="text-3xl mb-2">{getSubjectIcon(subject.name)}</div>
                                    <h3 className="font-medium text-gray-900 capitalize group-hover:text-primary-600">
                                        {subject.name}
                                    </h3>
                                    <p className="text-sm text-gray-600">{subject.count} questions</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

// Teacher Dashboard Component
const TeacherDashboard = ({ user, stats, subjects }) => {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-success-600 to-success-700 rounded-lg p-6 text-white">
                <h1 className="text-2xl font-bold mb-2">
                    Welcome, {user?.firstName}! 👨‍🏫
                </h1>
                <p className="text-success-100">
                    Manage your students and questions effectively
                </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Students</p>
                            <p className="text-2xl font-bold text-gray-900">24</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Questions Created</p>
                            <p className="text-2xl font-bold text-gray-900">156</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                            <Target className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Avg Student Score</p>
                            <p className="text-2xl font-bold text-gray-900">78%</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-secondary-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Active Sessions</p>
                            <p className="text-2xl font-bold text-gray-900">8</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/students" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                            <Users className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">View Students</h3>
                            <p className="text-gray-600">Monitor student progress</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
                    </div>
                </Link>

                <Link to="/questions/create" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center group-hover:bg-success-200 transition-colors">
                            <Plus className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">Create Question</h3>
                            <p className="text-gray-600">Add new questions</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-success-600 transition-colors" />
                    </div>
                </Link>

                <Link to="/analytics" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center group-hover:bg-warning-200 transition-colors">
                            <BarChart3 className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">Analytics</h3>
                            <p className="text-gray-600">View detailed reports</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-warning-600 transition-colors" />
                    </div>
                </Link>
            </div>

            {/* Recent Student Activity */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Student Activity</h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                                <Users className="w-4 h-4 text-primary-600" />
                            </div>
                            <div className="ml-4">
                                <p className="font-medium text-gray-900">John Doe completed Physics quiz</p>
                                <p className="text-sm text-gray-600">Score: 85% • 15 minutes ago</p>
                            </div>
                        </div>
                        <div className="text-sm text-success-600 font-medium">85%</div>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                                <Users className="w-4 h-4 text-primary-600" />
                            </div>
                            <div className="ml-4">
                                <p className="font-medium text-gray-900">Jane Smith started Mathematics practice</p>
                                <p className="text-sm text-gray-600">Currently active • 5 minutes ago</p>
                            </div>
                        </div>
                        <div className="text-sm text-primary-600 font-medium">Active</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Admin Dashboard Component
const AdminDashboard = ({ user, stats, subjects }) => {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-error-600 to-error-700 rounded-lg p-6 text-white">
                <h1 className="text-2xl font-bold mb-2">
                    Welcome, {user?.firstName}! 🛡️
                </h1>
                <p className="text-error-100">
                    System administration and management
                </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Users</p>
                            <p className="text-2xl font-bold text-gray-900">342</p>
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
                            <p className="text-2xl font-bold text-gray-900">1,247</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                            <Target className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Active Sessions</p>
                            <p className="text-2xl font-bold text-gray-900">23</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                            <Shield className="w-6 h-6 text-secondary-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">System Health</p>
                            <p className="text-2xl font-bold text-gray-900">98%</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/users" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                            <Users className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">Manage Users</h3>
                            <p className="text-gray-600">User administration</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
                    </div>
                </Link>

                <Link to="/system" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center group-hover:bg-success-200 transition-colors">
                            <Settings className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">System Settings</h3>
                            <p className="text-gray-600">Configuration</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-success-600 transition-colors" />
                    </div>
                </Link>

                <Link to="/analytics" className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center group-hover:bg-warning-200 transition-colors">
                            <BarChart3 className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">System Analytics</h3>
                            <p className="text-gray-600">Platform insights</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-warning-600 transition-colors" />
                    </div>
                </Link>
            </div>

            {/* System Overview */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">System Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">User Distribution</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Students</span>
                                <span className="font-medium">298 (87%)</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Teachers</span>
                                <span className="font-medium">38 (11%)</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Admins</span>
                                <span className="font-medium">6 (2%)</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">Recent System Activity</h3>
                        <div className="space-y-3">
                            <div className="text-sm">
                                <p className="font-medium text-gray-900">New user registration</p>
                                <p className="text-gray-600">2 minutes ago</p>
                            </div>
                            <div className="text-sm">
                                <p className="font-medium text-gray-900">Database backup completed</p>
                                <p className="text-gray-600">1 hour ago</p>
                            </div>
                            <div className="text-sm">
                                <p className="font-medium text-gray-900">System maintenance</p>
                                <p className="text-gray-600">3 hours ago</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [recentActivity, setRecentActivity] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Only fetch student-specific data if user is a student
                if (user?.role === 'student') {
                    const [statsData, subjectsData] = await Promise.all([
                        progressService.getUserStats(),
                        questionService.getSubjects()
                    ]);

                    setStats(statsData);
                    setSubjects(subjectsData);

                    // Get recent activity from stats
                    if (statsData.recentActivity) {
                        setRecentActivity(statsData.recentActivity);
                    }
                } else {
                    // For teachers and admins, just fetch subjects
                    const subjectsData = await questionService.getSubjects();
                    setSubjects(subjectsData);
                }
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [user?.role]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    // Render different dashboard based on user role
    if (user?.role === 'teacher') {
        return <TeacherDashboard user={user} stats={stats} subjects={subjects} />;
    } else if (user?.role === 'admin') {
        return <AdminDashboard user={user} stats={stats} subjects={subjects} />;
    } else {
        return <StudentDashboard user={user} stats={stats} recentActivity={recentActivity} subjects={subjects} />;
    }
};

export default Dashboard; 