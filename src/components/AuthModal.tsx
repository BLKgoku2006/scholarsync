import React, { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignInSuccess: (user: { name: string; avatar: string; email: string }) => void;
}

export default function AuthModal({ isOpen, onClose, onSignInSuccess }: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleDemoSignIn = (userType: 'student' | 'professor') => {
    if (userType === 'student') {
      onSignInSuccess({
        name: 'Mya Collins',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBno6aGaeIhL_vVXzH5-uSv99WKeiWMYzauFTAlqR52sQO6TtyAxdWUWy9en_z9_deOn82zt4TDGtWmzEFHWjdQwP29Xiaper5eWcLsd-VVntY42pi5s8_yGvwlvOTBvU0XGPwXLh-fGLlz8HcXsrFuNpkVJ95vZqAc9gUAAu_Oy6fA8l26p-tHgHaDPmGo60DcIkG1C0orgEJSyxyT0DvL_WcWds-kDHD6rSlKradRMxN92yMfonNBy9K-Arw8mvXSlzpQz2N6B4g',
        email: 'mcollins@university.edu',
      });
    } else {
      onSignInSuccess({
        name: 'Dr. Elena Volkov',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgTi6CAIs3FZd-N4t-gdsJ1t1B5_hFPFmNwKXWzpIALLmWoP4QTj-J6ftVcIs9bifMNOD7RHVjpN446msmbwshvj6BdzZs4Jl-L9lnOg_1lOp5RS-DvehIk3wNiwBieojHWDoWWuiTV4lBUdfZnj7NOAH8qY42oLjAqMDPxiYbVoSII1OdogKeehrnGFw1-ymfugg8ArwhEvBxmq3uqYrFXic8txNa-YmyIqBKGjNqofmNppkWA-kYM23GYOu7RsVEjqH3hgq2iA0',
        email: 'evolkov@mit.edu',
      });
    }
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both fields.');
      return;
    }
    setError('');
    // Mock user login
    onSignInSuccess({
      name: email.split('@')[0].toUpperCase(),
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBno6aGaeIhL_vVXzH5-uSv99WKeiWMYzauFTAlqR52sQO6TtyAxdWUWy9en_z9_deOn82zt4TDGtWmzEFHWjdQwP29Xiaper5eWcLsd-VVntY42pi5s8_yGvwlvOTBvU0XGPwXLh-fGLlz8HcXsrFuNpkVJ95vZqAc9gUAAu_Oy6fA8l26p-tHgHaDPmGo60DcIkG1C0orgEJSyxyT0DvL_WcWds-kDHD6rSlKradRMxN92yMfonNBy9K-Arw8mvXSlzpQz2N6B4g',
      email: email,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="auth-modal" 
        className="relative bg-white dark:bg-slate-950 w-full max-w-md p-8 rounded-2xl border border-rose-100 dark:border-slate-800 shadow-2xl transition-colors"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-slate-900 flex items-center justify-center mx-auto mb-3">
            <span className="material-symbols-outlined text-sky-600 text-3xl">school</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome Back</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[320px] mx-auto">
            Sign in to ScholarSync to start study lists, custom summaries, interactive flashcards and reviews.
          </p>
        </div>

        {error && (
          <div className="mb-4 text-xs bg-red-50 text-red-500 p-3 rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-400 mb-1">Email address</label>
            <input
              type="email"
              placeholder="e.g. mcollins@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 dark:text-white transition-all"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-400 mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 dark:text-white transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-semibold rounded-lg text-xs tracking-wide transition-all cursor-pointer"
          >
            Sign In with Email
          </button>
        </form>

        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
          <span className="flex-shrink mx-4 text-slate-400 text-[10px] uppercase font-bold">Or Demo Profiles</span>
          <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={() => handleDemoSignIn('student')}
            className="flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-800 py-2.5 rounded-lg text-xs hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer dark:text-white"
          >
            <span className="material-symbols-outlined text-sm text-amber-500">person</span>
            <span>Mya (Student)</span>
          </button>
          <button
            onClick={() => handleDemoSignIn('professor')}
            className="flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-800 py-2.5 rounded-lg text-xs hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer dark:text-white"
          >
            <span className="material-symbols-outlined text-sm text-sky-500">school</span>
            <span>Elena (Professor)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
