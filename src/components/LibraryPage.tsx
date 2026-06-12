import React, { useState } from 'react';
import { Note } from '../types';

interface LibraryPageProps {
  notes: Note[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onNoteSelect: (note: Note) => void;
}

export default function LibraryPage({
  notes,
  searchQuery,
  setSearchQuery,
  onNoteSelect,
}: LibraryPageProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'all' | 'downloaded' | 'prof'>('all');
  const [showPremiumAd, setShowPremiumAd] = useState(true);

  // Subject directories sidebar
  const subjects = [
    { name: 'All', icon: 'grid_view' },
    { name: 'Physics', icon: 'science' },
    { name: 'Business', icon: 'trending_up' },
    { name: 'Computer Science', icon: 'code' },
    { name: 'Law', icon: 'gavel' },
  ];

  // Apply filters
  const filteredNotes = notes.filter((note) => {
    // Subject filter
    if (selectedSubject !== 'All' && note.subject.toLowerCase() !== selectedSubject.toLowerCase()) {
      return false;
    }
    
    // Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const inTitle = note.title.toLowerCase().includes(q);
      const inDesc = note.description.toLowerCase().includes(q);
      const inAuthor = note.authorName.toLowerCase().includes(q);
      const inSubject = note.subject.toLowerCase().includes(q);
      const inUni = note.university.toLowerCase().includes(q);
      if (!inTitle && !inDesc && !inAuthor && !inSubject && !inUni) {
        return false;
      }
    }

    // Tab filters
    if (activeTab === 'downloaded') {
      return note.id === 'quantum-computing-foundations' || note.isCustom; // Mock downloaded
    }
    if (activeTab === 'prof') {
      return note.rating >= 4.9; // Premium recommendations
    }

    return true;
  });

  return (
    <div id="library-page" className="w-full max-w-[1440px] mx-auto px-4 md:px-12 py-8 flex flex-col lg:flex-row gap-8 bg-transparent transition-colors">
      
      {/* Left Sidebar - Academic Domains Directory */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6 relative z-10">
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-xs font-bold uppercase text-white/40 tracking-widest mb-4 font-mono">Academic Domains</h2>
          <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none">
            {subjects.map((sub) => (
              <button
                key={sub.name}
                onClick={() => setSelectedSubject(sub.name)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-medium transition-all transition-colors duration-200 cursor-pointer whitespace-nowrap lg:whitespace-normal w-full text-left ${
                  selectedSubject === sub.name
                    ? 'bg-orange-500/10 text-orange-400 font-bold border border-orange-500/20'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{sub.icon}</span>
                <span>{sub.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Premium Upgrade Widget */}
        {showPremiumAd && (
          <div className="relative overflow-hidden bg-gradient-to-br from-[#141416] via-[#09090b] to-[#12041d] text-white p-6 rounded-2xl border border-orange-500/20 shadow-xl shadow-black/40">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl" />
            <button
              onClick={() => setShowPremiumAd(false)}
              className="absolute top-3 right-3 text-white/40 hover:text-white"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
            <span className="material-symbols-outlined text-orange-500 text-4xl mb-4">gavel</span>
            <h3 className="font-bold text-sm tracking-tight text-white font-sans">Unlock ScholarSync Premium</h3>
            <p className="text-[11px] text-white/65 mt-2 leading-relaxed">
              Gain unlimited flashcards, advanced AI workspace summaries, and expert review certifications.
            </p>
            <div className="flex items-center justify-between mt-5 pt-3 border-t border-white/5">
              <span className="text-xs font-bold font-mono">$9.99/mo</span>
              <button className="bg-orange-500 hover:bg-orange-600 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-lg transition-transform active:scale-95 cursor-pointer">
                Upgrade Now
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Main Library Stream */}
      <main className="flex-grow flex flex-col gap-6 relative z-10">
        {/* Top Filter and Search Control Area */}
        <div className="glass-panel p-4 md:p-6 rounded-2xl">
          
          {/* Mobile search bar */}
          <div className="relative sm:hidden mb-4">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-base">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides..."
              className="pl-9 pr-4 py-2 w-full bg-white/5 border border-white/10 text-white rounded-lg text-xs focus:ring-1 focus:ring-orange-500/50"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Tab switchers */}
            <div className="flex items-center gap-2 border-b border-white/5 w-full sm:w-auto pb-2 sm:pb-0">
              <button
                onClick={() => setActiveTab('all')}
                className={`pb-2 px-3 text-xs font-semibold cursor-pointer transition-all ${
                  activeTab === 'all'
                    ? 'text-orange-500 border-b-2 border-orange-500 font-bold'
                    : 'text-white/40 hover:text-white'
                }`}
              >
                All Papers
              </button>
              <button
                onClick={() => setActiveTab('downloaded')}
                className={`pb-2 px-3 text-xs font-semibold cursor-pointer transition-all ${
                  activeTab === 'downloaded'
                    ? 'text-orange-500 border-b-2 border-orange-500 font-bold'
                    : 'text-white/40 hover:text-white'
                }`}
              >
                My Downloaded
              </button>
              <button
                onClick={() => setActiveTab('prof')}
                className={`pb-2 px-3 text-xs font-semibold cursor-pointer transition-all ${
                  activeTab === 'prof'
                    ? 'text-orange-500 border-b-2 border-orange-500 font-bold'
                    : 'text-white/40 hover:text-white'
                }`}
              >
                Professor Recommendations
              </button>
            </div>

            {/* Quick stats indicator */}
            <p className="text-[11px] font-semibold text-white/40 font-mono self-end">
              Showing {filteredNotes.length} papers
            </p>
          </div>
        </div>

        {/* Paper Grid */}
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => onNoteSelect(note)}
                className="group flex flex-col justify-between glass-panel glass-panel-hover p-6 rounded-2xl transition-all duration-300 cursor-pointer"
              >
                <div>
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wider">
                      {note.subject}
                    </span>
                    <span className="text-[10px] font-mono font-medium text-white/50 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md">
                      {note.university}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white line-clamp-2 group-hover:text-orange-400 transition-colors">
                    {note.title}
                  </h3>
                  
                  <p className="text-xs text-slate-400 line-clamp-3 mt-3 leading-relaxed">
                    {note.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-neutral-800 overflow-hidden shrink-0 border border-white/10">
                      <img 
                        src={note.authorImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBno6aGaeIhL_vVXzH5-uSv99WKeiWMYzauFTAlqR52sQO6TtyAxdWUWy9en_z9_deOn82zt4TDGtWmzEFHWjdQwP29Xiaper5eWcLsd-VVntY42pi5s8_yGvwlvOTBvU0XGPwXLh-fGLlz8HcXsrFuNpkVJ95vZqAc9gUAAu_Oy6fA8l26p-tHgHaDPmGo60DcIkG1C0orgEJSyxyT0DvL_WcWds-kDHD6rSlKradRMxN92yMfonNBy9K-Arw8mvXSlzpQz2N6B4g'} 
                        alt={note.authorName} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="font-medium text-slate-300 truncate max-w-[80px]">
                      {note.authorName}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 font-bold text-white/80">
                      <span className="material-symbols-outlined text-[13px] text-amber-500 fill">star</span>
                      <span>{note.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-450 font-medium">
                      <span className="material-symbols-outlined text-[13px] text-orange-500">download</span>
                      <span>{note.downloads}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-2xl py-16 px-4 text-center">
            <span className="material-symbols-outlined text-white/20 text-5xl mb-3">folder_off</span>
            <h3 className="font-bold text-white text-sm">No Papers Found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              We couldn't find any resources matching your current search or status filter. Try altering keywords or filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('All');
                setActiveTab('all');
              }}
              className="mt-4 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Standard Pagination panel */}
        <div className="flex justify-center items-center gap-2 mt-8">
          <button className="p-2 border border-white/5 rounded-lg text-white/20 cursor-not-allowed">
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          <button className="w-8 h-8 rounded-lg bg-orange-500 text-white font-bold text-xs">1</button>
          <button className="w-8 h-8 rounded-lg border border-white/5 text-white/50 font-bold text-xs hover:bg-white/5 transition-colors">2</button>
          <button className="w-8 h-8 rounded-lg border border-white/5 text-white/50 font-bold text-xs hover:bg-white/5 transition-colors">3</button>
          <button className="p-2 border border-white/5 rounded-lg text-white/50 hover:bg-white/5 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </main>

    </div>
  );
}
