import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserAuth } from '../../context/AuthContext';

const ResetPassword: React.FC = () => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();
    const { updatePassword } = UserAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Validate passwords match
        if (newPassword !== confirmPassword) {
            setError('New passwords do not match');
            return;
        }

        // Validate password length
        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        try {
            const result = await updatePassword(newPassword);
            if (result.success) {
                setSuccess('Password updated successfully!');
                // Clear form
                setNewPassword('');
                setConfirmPassword('');
                // Optionally redirect after a delay
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else {
                setError(result.error?.message || 'Failed to update password');
            }
        } catch (error) {
            console.error('Error updating password:', error);
            setError('An unexpected error occurred');
        }
    };

    return (
        <div className="min-h-screen bg-cream flex items-center justify-center p-4">
            <div className="bg-white border border-olive-200 rounded-lg shadow-sm p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold text-forest mb-6 text-center">Reset Password</h2>

                {error && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="newPassword" className="block text-sm font-medium text-forest mb-2">
                            New Password
                        </label>
                        <input
                            id="newPassword"
                            type="password"
                            value={newPassword}
                            onChange={e => setNewPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border-2 border-olive rounded-md
                                     focus:border-forest focus:ring-2 focus:ring-forest-100
                                     outline-none transition-colors"
                            placeholder="Enter new password"
                            minLength={6}
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-forest mb-2">
                            Confirm New Password
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border-2 border-olive rounded-md
                                     focus:border-forest focus:ring-2 focus:ring-forest-100
                                     outline-none transition-colors"
                            placeholder="Confirm new password"
                            minLength={6}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-forest text-cream px-6 py-3 rounded-lg
                                 hover:bg-forest-600 active:bg-forest-700
                                 transition-colors font-medium shadow-sm"
                    >
                        Update Password
                    </button>
                </form>

                <p className="text-center mt-6 text-dusty-rose">
                    <button
                        onClick={() => navigate('/')}
                        className="text-orange hover:text-orange-600 font-medium"
                    >
                        Back to Dashboard
                    </button>
                </p>
            </div>
        </div>
    );
};

export default ResetPassword;
