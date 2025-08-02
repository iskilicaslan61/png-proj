import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    BookOpen,
    BarChart3,
    User,
    LogOut,
    Menu,
    X,
    Home,
    Target,
    TrendingUp,
    Users,
    Settings,
    Plus,
    Shield
} from 'lucide-react';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    // Base navigation for all authenticated users
    const baseNavigation = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Dashboard', href: '/dashboard', icon: BarChart3, protected: true },
    ];

    // Student-specific navigation
    const studentNavigation = [
        { name: 'Questions', href: '/questions', icon: BookOpen, protected: true },
        { name: 'Practice', href: '/practice', icon: Target, protected: true },
        { name: 'Progress', href: '/progress', icon: TrendingUp, protected: true },
    ];

    // Teacher-specific navigation
    const teacherNavigation = [
        { name: 'Students', href: '/students', icon: Users, protected: true, roles: ['teacher', 'admin'] },
        { name: 'Questions', href: '/questions', icon: BookOpen, protected: true },
        { name: 'Create Question', href: '/questions/create', icon: Plus, protected: true, roles: ['teacher', 'admin'] },
        { name: 'Analytics', href: '/analytics', icon: TrendingUp, protected: true, roles: ['teacher', 'admin'] },
    ];

    // Admin-specific navigation
    const adminNavigation = [
        { name: 'Users', href: '/users', icon: Users, protected: true, roles: ['admin'] },
        { name: 'System', href: '/system', icon: Settings, protected: true, roles: ['admin'] },
    ];

    // Combine navigation based on user role
    const getNavigation = () => {
        let navigation = [...baseNavigation];

        if (user) {
            if (user.role === 'student') {
                navigation = [...navigation, ...studentNavigation];
            } else if (user.role === 'teacher') {
                navigation = [...navigation, ...teacherNavigation];
            } else if (user.role === 'admin') {
                navigation = [...navigation, ...teacherNavigation, ...adminNavigation];
            }
        }

        return navigation;
    };

    const navigation = getNavigation();

    const isActive = (path) => location.pathname === path;

    const canAccess = (item) => {
        if (!item.roles) return true;
        return item.roles.includes(user?.role);
    };

    return (
        <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-gray-900">ExamPrepHub</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navigation.map((item) => {
                            if (item.protected && !user) return null;
                            if (!canAccess(item)) return null;

                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.href)
                                        ? 'text-primary-600 bg-primary-50'
                                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                                        }`}
                                >
                                    <item.icon className="w-4 h-4" />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Menu / Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="flex items-center space-x-2 text-sm text-gray-700 hover:text-primary-600 focus:outline-none"
                                >
                                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                                        {user.role === 'admin' ? (
                                            <Shield className="w-4 h-4 text-primary-600" />
                                        ) : user.role === 'teacher' ? (
                                            <Users className="w-4 h-4 text-primary-600" />
                                        ) : (
                                            <User className="w-4 h-4 text-primary-600" />
                                        )}
                                    </div>
                                    <div className="text-left">
                                        <span className="block">{user.firstName}</span>
                                        <span className="text-xs text-gray-500 capitalize">{user.role}</span>
                                    </div>
                                </button>

                                {isMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                                        <Link
                                            to="/profile"
                                            className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <User className="w-4 h-4" />
                                            <span>Profile</span>
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/login"
                                    className="text-gray-600 hover:text-primary-600 font-medium"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn-primary"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-md text-gray-600 hover:text-primary-600 hover:bg-gray-50"
                    >
                        {isMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200">
                        <nav className="space-y-2">
                            {navigation.map((item) => {
                                if (item.protected && !user) return null;
                                if (!canAccess(item)) return null;

                                return (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium ${isActive(item.href)
                                            ? 'text-primary-600 bg-primary-50'
                                            : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                                            }`}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <item.icon className="w-4 h-4" />
                                        <span>{item.name}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        {user ? (
                            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                                <Link
                                    to="/profile"
                                    className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-primary-600"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <User className="w-4 h-4" />
                                    <span>Profile</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-600 hover:text-primary-600"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                                <Link
                                    to="/login"
                                    className="block px-3 py-2 text-sm text-gray-600 hover:text-primary-600"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="block px-3 py-2 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header; 