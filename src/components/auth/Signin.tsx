import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserAuth } from '../../context/AuthContext';

const Signin: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { session, signInUser } = UserAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Handle sign-in logic here
        console.log('Email:', email, 'Password:', password);
        try{
            const result = await signInUser(email, password);
            if(result.success){
                console.log("Sign in successful, redirecting...");
                // Redirect to home or another page after successful signin
                navigate("/");
            }
        }catch(error){
            console.error("Error signing in:", error);
        }
    };

    return (
        <div className="min-h-screen bg-cream flex items-center justify-center p-4">
            <div className="bg-white border border-olive-200 rounded-lg shadow-sm p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold text-forest mb-6 text-center">Sign In</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-forest mb-2">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 border-2 border-olive rounded-md
                                     focus:border-forest focus:ring-2 focus:ring-forest-100
                                     outline-none transition-colors"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-forest mb-2">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border-2 border-olive rounded-md
                                     focus:border-forest focus:ring-2 focus:ring-forest-100
                                     outline-none transition-colors"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-forest text-cream px-6 py-3 rounded-lg
                                 hover:bg-forest-600 active:bg-forest-700
                                 transition-colors font-medium shadow-sm"
                    >
                        Sign In
                    </button>
                </form>
                <p className="text-center mt-6 text-dusty-rose">
                    <Link to="/signup" className="text-orange hover:text-orange-600 font-medium">Create a new Account!</Link>
                </p>
            </div>
        </div>
    );
};

export default Signin;