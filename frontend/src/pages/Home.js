import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    BookOpen,
    Target,
    TrendingUp,
    Users,
    CheckCircle,
    ArrowRight,
    BarChart3,
    Clock,
    Award
} from 'lucide-react';

const Home = () => {
    const { user } = useAuth();

    const features = [
        {
            icon: BookOpen,
            title: 'Comprehensive Question Bank',
            description: 'Access thousands of carefully curated exam questions across multiple subjects and difficulty levels.'
        },
        {
            icon: Target,
            title: 'Smart Practice Sessions',
            description: 'Practice with adaptive quizzes that focus on your weak areas and track your improvement.'
        },
        {
            icon: TrendingUp,
            title: 'Detailed Progress Tracking',
            description: 'Monitor your performance with detailed analytics and insights to optimize your study strategy.'
        },
        {
            icon: Users,
            title: 'Community Learning',
            description: 'Learn from other students and share your knowledge in a collaborative environment.'
        }
    ];

    const stats = [
        { icon: BookOpen, label: 'Questions', value: '1000+' },
        { icon: Users, label: 'Students', value: '5000+' },
        { icon: CheckCircle, label: 'Success Rate', value: '85%' },
        { icon: Award, label: 'Subjects', value: '8' }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-primary-50 to-blue-50">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Master Your Exams with
                        <span className="text-primary-600"> ExamPrepHub</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Your comprehensive platform for exam preparation. Practice with real questions,
                        track your progress, and achieve your academic goals with confidence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {user ? (
                            <Link to="/dashboard" className="btn-primary text-lg px-8 py-3">
                                Go to Dashboard
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        ) : (
                            <>
                                <Link to="/register" className="btn-primary text-lg px-8 py-3">
                                    Get Started Free
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                                <Link to="/login" className="btn-secondary text-lg px-8 py-3">
                                    Sign In
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <stat.icon className="w-8 h-8 text-primary-600" />
                                </div>
                                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                                <div className="text-gray-600">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Why Choose ExamPrepHub?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Our platform is designed to help you succeed in your exams with proven methods and comprehensive resources.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="card text-center hover:shadow-lg transition-shadow">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <feature.icon className="w-8 h-8 text-primary-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            How It Works
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Get started in three simple steps and begin your exam preparation journey.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                                1
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Create Account</h3>
                            <p className="text-gray-600">
                                Sign up for free and create your personalized learning profile.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                                2
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Choose Subjects</h3>
                            <p className="text-gray-600">
                                Select your subjects and difficulty levels to start practicing.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                                3
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Track Progress</h3>
                            <p className="text-gray-600">
                                Monitor your performance and improve with detailed analytics.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary-600">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Ready to Ace Your Exams?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                        Join thousands of students who are already improving their exam scores with ExamPrepHub.
                    </p>
                    {user ? (
                        <Link to="/practice" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
                            Start Practicing
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    ) : (
                        <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
                            Get Started Free
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home; 