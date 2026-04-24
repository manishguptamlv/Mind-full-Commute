import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Leaf, Lock, Mail, ArrowRight } from 'lucide-react';

const AuthScreen: React.FC = () => {
  const { login } = useAuth();
  // Prefilled credentials for easy access
  const [email, setEmail] = useState('manish.gupta@mindfulcommute.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
        login(email);
        setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#00b894_0%,transparent_70%)]"></div>
        <div className="z-10 text-white max-w-md px-8">
            <div className="mb-6 flex items-center gap-2">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                    <Leaf className="w-8 h-8 text-secondary" />
                </div>
                <h1 className="text-3xl font-display font-bold">MindfulCommute</h1>
            </div>
            <h2 className="text-4xl font-light mb-6">Drive Less.<br/><span className="font-bold text-secondary">Connect More.</span></h2>
            <p className="text-blue-100 text-lg leading-relaxed">Join 5,000+ colleagues reducing their carbon footprint while networking on the go.</p>
            
            <div className="mt-12 grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                    <p className="text-2xl font-bold">12k+</p>
                    <p className="text-sm text-blue-200">kg CO2 Saved</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                    <p className="text-2xl font-bold">450</p>
                    <p className="text-sm text-blue-200">Trees Planted</p>
                </div>
            </div>
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">{isLogin ? 'Welcome Back, Manish!' : 'Create Account'}</h2>
                <p className="text-gray-500 text-sm mt-2">{isLogin ? 'Enter your corporate credentials to continue.' : 'Join the sustainable movement today.'}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Corporate Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input 
                            type="email" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input 
                            type="password" 
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder="••••••••"
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded text-primary focus:ring-primary" defaultChecked />
                        <span className="text-gray-600">Remember me</span>
                    </label>
                    <a href="#" className="text-primary font-medium hover:underline">Forgot password?</a>
                </div>

                <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                    {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
                    {!isLoading && <ArrowRight className="w-4 h-4" />}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-semibold hover:underline">
                    {isLogin ? 'Sign up' : 'Log in'}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;