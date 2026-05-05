import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLogin } from '../hooks/useAuth';
import { Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loginMutation = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm shadow-xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
        <p className="text-slate-400">Enter your credentials to access your account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-lg px-3 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-all">
            <Mail className="w-5 h-5 text-slate-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-none outline-none py-3 text-white placeholder:text-slate-600"
              placeholder="••••••••"
              required
            />
          </div>
          <div className="flex justify-end mt-2">
            <Link to="/forgot-password" className="text-sm text-slate-400 hover:text-primary-400 transition-colors">
              Forgot password?
            </Link>
          </div>
        </div>

        {loginMutation.isError && (
          <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm">
            <AlertCircle className="w-5 h-5" />
            <span>{ (loginMutation.error as any)?.response?.data?.message || 'Invalid credentials' }</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="w-full bg-primary-600 hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20"
        >
          {loginMutation.isPending ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      <p className="text-center mt-8 text-slate-400 text-sm">
        Don't have an account?{' '}
        <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium underline underline-offset-4">
          Register here
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
