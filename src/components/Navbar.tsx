import React from 'react';
import { ActiveView } from '../types';

interface NavbarProps {
  currentView: ActiveView;
  setView: (view: ActiveView) => void;
  onSignInClick: () => void;
  currentUser: { name: string; avatar: string; email: string } | null;
  onSignOut: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export default function Navbar({
  currentView,
  setView,
  onSignInClick,
  currentUser,
  onSignOut,
  searchQuery,
  setSearchQuery,
}: NavbarProps) {
  return (
    <header className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50 transition-all">
      <nav id="top-nav" className="flex justify-between items-center w-full px-4 md:px-16 py-4 max-w-[1440px] mx-auto">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setView('landing')} 
          className="flex items-center gap-2 cursor-pointer font-bold text-2xl tracking-tight text-white"
        >
          <span className="material-symbols-outlined text-orange-500 text-3xl">school</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-orange-400 font-extrabold">ScholarSync</span>
        </div>

        {/* Tab Links - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => setView('library')}
            className={`font-medium text-xs uppercase tracking-wider transition-all cursor-pointer py-1 ${
              currentView === 'library'
                ? 'text-orange-500 border-b-2 border-orange-500 font-bold'
                : 'text-white/50 hover:text-white'
            }`}
          >
            Library
          </button>
          <button
            onClick={() => setView('upload')}
            className={`font-medium text-xs uppercase tracking-wider transition-all cursor-pointer py-1 ${
              currentView === 'upload'
                ? 'text-orange-500 border-b-2 border-orange-500 font-bold'
                : 'text-white/50 hover:text-white'
            }`}
          >
            Upload
          </button>
          <button
            onClick={() => {
              setView('library');
            }}
            className={`font-medium text-xs uppercase tracking-wider transition-all cursor-pointer py-1 ${
              currentView === 'reader'
                ? 'text-orange-500 border-b-2 border-orange-500 font-bold'
                : 'text-white/50 hover:text-white'
            }`}
          >
            My Notes
          </button>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-4">
          
          {/* Quick Search input in Header (only on relevant views) */}
          {currentView !== 'upload' && currentView !== 'reader' && (
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-lg">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                className="pl-9 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all w-48 lg:w-64"
              />
            </div>
          )}

          {currentUser ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden lg:block">
                <p className="text-xs font-semibold text-white/80 truncate max-w-[120px]">
                  {currentUser.name}
                </p>
                <button
                  onClick={onSignOut}
                  className="text-[10px] text-orange-500 hover:text-orange-400 hover:underline cursor-pointer block ml-auto"
                >
                  Sign Out
                </button>
              </div>
              <div className="w-9 h-9 rounded-full bg-white/10 overflow-hidden ring-1 ring-white/10">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : (
            <button
              onClick={onSignInClick}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-all active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">login</span>
              <span>Sign In</span>
            </button>
          )}

          {/* Collapsible Mobile Menu toggle */}
          <button 
            className="md:hidden text-white/50 hover:text-white"
            onClick={() => setView(currentView === 'library' ? 'upload' : 'library')}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>

      </nav>
    </header>
  );
}
