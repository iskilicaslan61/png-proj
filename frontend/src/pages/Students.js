import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Users,
    Search,
    Filter,
    Eye,
    TrendingUp,
    Calendar,
    Award,
    Clock
} from 'lucide-react';

const Students = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSubject, setFilterSubject] = useState('all');

    useEffect(() => {
        // Simulate fetching students data
        setTimeout(() => {
            const mockStudents = [
                {
                    id: 1,
                    firstName: 'John',
                    lastName: 'Doe',
                    email: 'john.doe@example.com',
                    role: 'student',
                    isActive: true,
                    lastLoginAt: '2024-01-15T10:30:00Z',
                    stats: {
                        totalAttempts: 45,
                        correctAttempts: 38,
                        accuracy: 84,
                        avgTimeSpent: 120,
                        lastActivity: '2024-01-15T09:15:00Z'
                    }
                },
                {
                    id: 2,
                    firstName: 'Jane',
                    lastName: 'Smith',
                    email: 'jane.smith@example.com',
                    role: 'student',
                    isActive: true,
                    lastLoginAt: '2024-01-15T08:45:00Z',
                    stats: {
                        totalAttempts: 32,
                        correctAttempts: 28,
                        accuracy: 88,
                        avgTimeSpent: 95,
                        lastActivity: '2024-01-15T08:30:00Z'
                    }
                },
                {
                    id: 3,
                    firstName: 'Mike',
                    lastName: 'Johnson',
                    email: 'mike.johnson@example.com',
                    role: 'student',
                    isActive: false,
                    lastLoginAt: '2024-01-14T16:20:00Z',
                    stats: {
                        totalAttempts: 18,
                        correctAttempts: 12,
                        accuracy: 67,
                        avgTimeSpent: 150,
                        lastActivity: '2024-01-14T15:45:00Z'
                    }
                }
            ];
            setStudents(mockStudents);
            setLoading(false);
        }, 1000);
    }, []);

    const filteredStudents = students.filter(student => {
        const matchesSearch = student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.email.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
    });

    const getAccuracyColor = (accuracy) => {
        if (accuracy >= 80) return 'text-success-600';
        if (accuracy >= 60) return 'text-warning-600';
        return 'text-error-600';
    };

    const getStatusBadge = (isActive) => {
        return isActive ?
            <span className="badge badge-success">Active</span> :
            <span className="badge badge-secondary">Inactive</span>;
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
                    <h1 className="text-2xl font-bold text-gray-900">Students</h1>
                    <p className="text-gray-600">Monitor and manage student progress</p>
                </div>
                <div className="mt-4 sm:mt-0">
                    <Link
                        to="/analytics"
                        className="btn-primary flex items-center space-x-2"
                    >
                        <TrendingUp className="w-4 h-4" />
                        <span>View Analytics</span>
                    </Link>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="card">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search students..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input pl-10 w-full"
                            />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <select
                            value={filterSubject}
                            onChange={(e) => setFilterSubject(e.target.value)}
                            className="input"
                        >
                            <option value="all">All Subjects</option>
                            <option value="mathematics">Mathematics</option>
                            <option value="physics">Physics</option>
                            <option value="chemistry">Chemistry</option>
                            <option value="biology">Biology</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Students List */}
            <div className="card">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Student
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Attempts
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Accuracy
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Avg Time
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Last Activity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredStudents.map((student) => (
                                <tr key={student.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                                                <Users className="w-5 h-5 text-primary-600" />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {student.firstName} {student.lastName}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {student.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {getStatusBadge(student.isActive)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {student.stats.totalAttempts}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`text-sm font-medium ${getAccuracyColor(student.stats.accuracy)}`}>
                                            {student.stats.accuracy}%
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {Math.round(student.stats.avgTimeSpent / 60)}m
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(student.stats.lastActivity).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <Link
                                            to={`/students/${student.id}`}
                                            className="text-primary-600 hover:text-primary-900 flex items-center space-x-1"
                                        >
                                            <Eye className="w-4 h-4" />
                                            <span>View</span>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredStudents.length === 0 && (
                    <div className="text-center py-12">
                        <Users className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No students found</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {searchTerm ? 'Try adjusting your search terms.' : 'No students are currently registered.'}
                        </p>
                    </div>
                )}
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Students</p>
                            <p className="text-2xl font-bold text-gray-900">{students.length}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                            <Award className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Active Students</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {students.filter(s => s.isActive).length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-warning-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Avg Accuracy</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {Math.round(students.reduce((acc, s) => acc + s.stats.accuracy, 0) / students.length)}%
                            </p>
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
                            <p className="text-2xl font-bold text-gray-900">
                                {Math.round(students.reduce((acc, s) => acc + s.stats.avgTimeSpent, 0) / students.length / 60)}m
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Students; 