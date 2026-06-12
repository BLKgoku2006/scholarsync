import React, { useState, useEffect } from 'react';
import { ActiveView, Note } from './types';
import { getStoredNotes, saveNote } from './data';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import LandingPage from './components/LandingPage';
import LibraryPage from './components/LibraryPage';
import UploadPage from './components/UploadPage';
import ReaderPage from './components/ReaderPage';

export default function App() {
  const [currentView, setView] = useState<ActiveView>('landing');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  // Authenticated state
  const [currentUser, setCurrentUser] = useState<{ name: string; avatar: string; email: string } | null>({
    name: 'Mya Collins',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBno6aGaeIhL_vVXzH5-uSv99WKeiWMYzauFTAlqR52sQO6TtyAxdWUWy9en_z9_deOn82zt4TDGtWmzEFHWjdQwP29Xiaper5eWcLsd-VVntY42pi5s8_yGvwlvOTBvU0XGPwXLh-fGLlz8HcXsrFuNpkVJ95vZqAc9gUAAu_Oy6fA8l26p-tHgHaDPmGo60DcIkG1C0orgEJSyxyT0DvL_WcWds-kDHD6rSlKradRMxN92yMfonNBy9K-Arw8mvXSlzpQz2N6B4g',
    email: 'mcollins@university.edu',
  });

  // Initialize data
  useEffect(() => {
    setNotes(getStoredNotes());

    // Respect active session state or default to true
    setDarkMode(true);
  }, []);

  // Update theme class on HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle document uploaded
  const handleUploadSuccess = (rawProps: Partial<Note>) => {
    const newNote = saveNote(rawProps);
    // Reload note stream
    setNotes(getStoredNotes());
    // Auto navigate to the study reader workspace with this new document!
    setSelectedNote(newNote);
    setView('reader');
  };

  const handleNoteSelect = (note: Note) => {
    setSelectedNote(note);
    setView('reader');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 transition-colors duration-300 flex flex-col justify-between relative overflow-x-hidden selection:bg-orange-500/30 selection:text-white">
      {/* Dynamic Immersive ambient spotlight glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-orange-950/20 blur-[130px]" />
        <div className="absolute bottom-[5%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-indigo-950/20 blur-[140px]" />
      </div>

      {/* Top Navbar */}
      <div className="relative z-10 w-full flex flex-col min-h-screen">
        <Navbar
          currentView={currentView}
          setView={(v) => {
            setView(v);
            setSelectedNote(null);
          }}
          onSignInClick={() => setIsAuthModalOpen(true)}
          currentUser={currentUser}
          onSignOut={() => setCurrentUser(null)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Main View Area */}
        <div className="flex-grow flex flex-col relative z-10">
        {currentView === 'landing' && (
          <LandingPage
            setView={(view) => {
              setView(view);
              if (view === 'library') setSelectedNote(null);
            }}
            notes={notes}
            onNoteSelect={handleNoteSelect}
          />
        )}

        {currentView === 'library' && (
          <LibraryPage
            notes={notes}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onNoteSelect={handleNoteSelect}
          />
        )}

        {currentView === 'upload' && (
          <UploadPage
            onUploadSuccess={handleUploadSuccess}
            currentUser={currentUser}
            setView={setView}
          />
        )}

        {currentView === 'reader' && selectedNote && (
          <ReaderPage
            note={selectedNote}
            onBack={() => {
              setView('library');
              setSelectedNote(null);
            }}
          />
        )}
      </div>

      {/* Floating Theme Toggle (Aesthetic/Functional) */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed bottom-6 right-6 w-11 h-11 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-full flex items-center justify-center text-slate-700 dark:text-amber-400 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all z-40 cursor-pointer"
        title="Toggle Color Theme"
      >
        <span className="material-symbols-outlined text-[20px] select-none">
          {darkMode ? 'light_mode' : 'dark_mode'}
        </span>
      </button>

      {/* Sign In Overlay Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSignInSuccess={setCurrentUser}
      />
      </div>
    </div>
  );
}
