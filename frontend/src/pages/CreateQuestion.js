import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    Save,
    X,
    BookOpen
} from 'lucide-react';

const CreateQuestion = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        subject: '',
        difficulty: 'medium',
        type: 'multiple_choice',
        options: ['', '', '', ''],
        correctAnswer: 0,
        explanation: '',
        tags: ''
    });
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleOptionChange = (index, value) => {
        const newOptions = [...formData.options];
        newOptions[index] = value;
        setFormData(prev => ({
            ...prev,
            options: newOptions
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Here you would make the actual API call
            console.log('Question data:', formData);

            // Redirect to questions page
            navigate('/questions');
        } catch (error) {
            console.error('Error creating question:', error);
        } finally {
            setLoading(false);
        }
    };

    const subjects = [
        'mathematics',
        'physics',
        'chemistry',
        'biology',
        'history',
        'geography',
        'literature',
        'english'
    ];

    const difficulties = [
        { value: 'easy', label: 'Easy' },
        { value: 'medium', label: 'Medium' },
        { value: 'hard', label: 'Hard' }
    ];

    const questionTypes = [
        { value: 'multiple_choice', label: 'Multiple Choice' },
        { value: 'true_false', label: 'True/False' },
        { value: 'fill_blank', label: 'Fill in the Blank' }
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Create New Question</h1>
                    <p className="text-gray-600">Add a new question to the question bank</p>
                </div>
                <button
                    onClick={() => navigate('/questions')}
                    className="btn-secondary flex items-center space-x-2"
                >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Question Details</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="label">Question Title</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                className="input"
                                placeholder="Enter question title"
                                required
                            />
                        </div>

                        <div>
                            <label className="label">Subject</label>
                            <select
                                name="subject"
                                value={formData.subject}
                                onChange={handleInputChange}
                                className="input"
                                required
                            >
                                <option value="">Select a subject</option>
                                {subjects.map(subject => (
                                    <option key={subject} value={subject}>
                                        {subject.charAt(0).toUpperCase() + subject.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="label">Difficulty</label>
                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleInputChange}
                                className="input"
                                required
                            >
                                {difficulties.map(difficulty => (
                                    <option key={difficulty.value} value={difficulty.value}>
                                        {difficulty.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="label">Question Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleInputChange}
                                className="input"
                                required
                            >
                                {questionTypes.map(type => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="mt-6">
                        <label className="label">Question Content</label>
                        <textarea
                            name="content"
                            value={formData.content}
                            onChange={handleInputChange}
                            className="input"
                            rows={4}
                            placeholder="Enter the question content..."
                            required
                        />
                    </div>
                </div>

                {/* Options */}
                <div className="card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Answer Options</h2>

                    <div className="space-y-4">
                        {formData.options.map((option, index) => (
                            <div key={index} className="flex items-center space-x-4">
                                <input
                                    type="radio"
                                    name="correctAnswer"
                                    value={index}
                                    checked={formData.correctAnswer === index}
                                    onChange={handleInputChange}
                                    className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                                />
                                <input
                                    type="text"
                                    value={option}
                                    onChange={(e) => handleOptionChange(index, e.target.value)}
                                    className="input flex-1"
                                    placeholder={`Option ${index + 1}`}
                                    required
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Explanation and Tags */}
                <div className="card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h2>

                    <div className="space-y-6">
                        <div>
                            <label className="label">Explanation</label>
                            <textarea
                                name="explanation"
                                value={formData.explanation}
                                onChange={handleInputChange}
                                className="input"
                                rows={3}
                                placeholder="Explain why this is the correct answer..."
                            />
                        </div>

                        <div>
                            <label className="label">Tags</label>
                            <input
                                type="text"
                                name="tags"
                                value={formData.tags}
                                onChange={handleInputChange}
                                className="input"
                                placeholder="Enter tags separated by commas (e.g., calculus, derivatives, math)"
                            />
                            <p className="text-sm text-gray-500 mt-1">
                                Tags help categorize and search for questions
                            </p>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end space-x-4">
                    <button
                        type="button"
                        onClick={() => navigate('/questions')}
                        className="btn-secondary"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary flex items-center space-x-2"
                    >
                        {loading ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                            <Save className="w-4 h-4" />
                        )}
                        <span>{loading ? 'Creating...' : 'Create Question'}</span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateQuestion; 