import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/useAuth';
import { User, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });

  const [familyInfo, setFamilyInfo] = useState({
    brother: '',
    sister: '',
    isSingleChild: false,
    mother: '',
    father: '',
    child: '',
    siblings: ''
  })
  const registerMutation = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate(formData);
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm shadow-xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
        <p className="text-slate-400">Join our community and share your hobbies</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-lg px-3 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-all">
            <User className="w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-transparent border-none outline-none py-3 text-white placeholder:text-slate-600"
              placeholder="John Doe"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-lg px-3 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-all">
            <Mail className="w-5 h-5 text-slate-500" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-transparent border-none outline-none py-3 text-white placeholder:text-slate-600"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-lg px-3 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-all">
            <Lock className="w-5 h-5 text-slate-500" />
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-transparent border-none outline-none py-3 text-white placeholder:text-slate-600"
              placeholder="••••••••"
              required
            />
          </div>
        </div>

        {registerMutation.isError && (
          <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm">
            <AlertCircle className="w-5 h-5" />
            <span>{ (registerMutation.error as any)?.response?.data?.message || 'Registration failed' }</span>
          </div>
        )}

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="w-full bg-primary-600 hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20"
        >
          {registerMutation.isPending ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            'Create Account'
          )}
        </button>
      </form>

      <p className="text-center mt-8 text-slate-400 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium underline underline-offset-4">
          Login here
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
