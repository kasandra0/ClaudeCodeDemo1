import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../../context/AuthContext";
import supabase from "../../config/supabaseClient";

interface SignupFormData {
  username: string;
  email: string;
  password: string;
}

const Signup: React.FC = () => {
  const [form, setForm] = useState<SignupFormData>({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>("");
  const [loading, setLoading] = useState(false);
  const { session, signUpNewUser } = UserAuth();
  console.log(session);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(true);
    try {
      const email = form.email.toLowerCase();
      const result = signUpNewUser(email, form.password);
      if (result.success) {
        navigate("/"); // Redirect to home or another page after successful signup
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-cream">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-olive">
        <h2 className="text-2xl font-bold text-center mb-6 text-forest">
          Sign Up
        </h2>
        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-forest mb-1">
              Username
            </label>
            <input
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border-2 border-olive rounded-md focus:border-forest focus:ring-2 focus:ring-forest-100 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-forest mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border-2 border-olive rounded-md focus:border-forest focus:ring-2 focus:ring-forest-100 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-forest mb-1">
              Password
            </label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border-2 border-olive rounded-md focus:border-forest focus:ring-2 focus:ring-forest-100 outline-none transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-forest text-cream px-6 py-3 rounded-lg hover:bg-forest-600 active:bg-forest-700 transition-colors font-medium shadow-sm"
          >
            Sign Up
          </button>
        </form>
        <p className="text-center mt-6 text-dusty-rose">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="text-orange hover:text-orange-600 font-medium"
          >
            Sign In
          </Link>
        </p>
        {submitted && (
          <div className="mt-4 bg-sage-50 border-l-4 border-sage p-4 rounded">
            <p className="text-sage-700 text-center font-medium">
              Signup submitted!
            </p>
          </div>
        )}
        {error && (
          <div className="mt-4 bg-red-50 border-l-4 border-red-400 p-4 rounded">
            <p className="text-red-700 text-center font-medium">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;
