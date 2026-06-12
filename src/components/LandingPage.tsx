import React from 'react';
import { ActiveView, Note } from '../types';

interface LandingPageProps {
  setView: (view: ActiveView) => void;
  onNoteSelect: (note: Note) => void;
  notes: Note[];
}

export default function LandingPage({ setView, onNoteSelect, notes }: LandingPageProps) {
  // Take top 3 notes to showcase as trending notes
  const trendingNotes = notes.slice(0, 3);

  return (
    <div id="landing-page" className="w-full relative bg-transparent transition-colors">
      
      {/* Hero Section */}
      <section className="relative px-4 py-20 md:py-28 text-center max-w-[1240px] mx-auto overflow-hidden">
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.125] max-w-4xl mx-auto">
          Centralized Intelligence for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300 font-extrabold">
            Academic Synthesis
          </span>
        </h1>
        
        <p className="text-sm md:text-base text-slate-300/80 mt-6 max-w-2xl mx-auto leading-relaxed">
          The unified repository for peer-certified lecture notes, textbook summaries, and interactive PDF analysis tools. Empower your collaborative university journey.
        </p>

        {/* Hero CTA buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10">
          <button
            onClick={() => setView('library')}
            className="w-full sm:w-auto px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs tracking-wider uppercase rounded-xl shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">explore</span>
            <span>Explore Repository</span>
          </button>
          
          <button
            onClick={() => setView('upload')}
            className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs tracking-wider uppercase rounded-xl shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">upload_file</span>
            <span>Contribute Knowledge</span>
          </button>
        </div>

        {/* Dynamic Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20 p-6 rounded-2xl glass-panel relative z-10">
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-450">12,450+</p>
            <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest mt-1">Study Guides</p>
          </div>
          <div className="text-center border-l border-white/5">
            <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-450">180+</p>
            <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest mt-1">Universities</p>
          </div>
          <div className="text-center border-l border-white/5">
            <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-450">45.8k</p>
            <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest mt-1">Downloads</p>
          </div>
          <div className="text-center border-l border-white/5">
            <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-450">100%</p>
            <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest mt-1">Peer Reviewed</p>
          </div>
        </div>
      </section>

      {/* Featured / Trending Repository Sections */}
      <section className="px-4 py-20 bg-transparent transition-colors border-t border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
            <div>
              <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">Trending Synthesis</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">Popular Lectures & Notes</h2>
            </div>
            <button
              onClick={() => setView('library')}
              className="text-xs font-bold text-orange-400 hover:text-orange-300 hover:underline mt-2 md:mt-0 cursor-pointer flex items-center gap-1"
            >
              <span>See Full Collection</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => onNoteSelect(note)}
                className="group relative flex flex-col justify-between rounded-2xl overflow-hidden cursor-pointer glass-panel glass-panel-hover transition-all duration-300"
              >
                {/* Subject tag overlay on background images or defaults */}
                <div className="h-44 bg-neutral-900 relative overflow-hidden flex items-center justify-center">
                  {note.bgUrl ? (
                    <img 
                      src={note.bgUrl} 
                      alt={note.title} 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#120a05] via-[#09090b] to-[#140b2a] flex flex-col justify-center px-6">
                      <span className="material-symbols-outlined text-orange-500/10 text-7xl absolute right-2 bottom-2">school</span>
                      <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest">{note.subject}</p>
                      <p className="text-slate-300 font-mono text-sm max-w-[200px] line-clamp-2 mt-1">{note.university}</p>
                    </div>
                  )}
                  <span className="absolute top-4 left-4 bg-[#0a0a0c]/90 text-orange-400 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm border border-white/5 shadow-md">
                    {note.subject}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="material-symbols-outlined text-amber-500 text-sm fill">star</span>
                      <span className="text-xs font-bold text-white/90">{note.rating}</span>
                      <span className="text-white/40 text-[10px]">({note.ratingCount})</span>
                    </div>
                    <h3 className="text-sm font-bold text-white line-clamp-2 group-hover:text-orange-400 transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                      {note.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 mt-6 pt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden bg-neutral-800 border border-white/10">
                        <img 
                          src={note.authorImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBno6aGaeIhL_vVXzH5-uSv99WKeiWMYzauFTAlqR52sQO6TtyAxdWUWy9en_z9_deOn82zt4TDGtWmzEFHWjdQwP29Xiaper5eWcLsd-VVntY42pi5s8_yGvwlvOTBvU0XGPwXLh-fGLlz8HcXsrFuNpkVJ95vZqAc9gUAAu_Oy6fA8l26p-tHgHaDPmGo60DcIkG1C0orgEJSyxyT0DvL_WcWds-kDHD6rSlKradRMxN92yMfonNBy9K-Arw8mvXSlzpQz2N6B4g'} 
                          alt={note.authorName} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-medium text-slate-400">{note.authorName}</span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-slate-400 font-semibold font-mono">
                      <span className="material-symbols-outlined text-sm text-orange-400">download</span>
                      <span>{note.downloads}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorial Process Walk-through Section */}
      <section className="px-4 py-20 bg-transparent border-t border-b border-white/5 transition-colors">
        <div className="max-w-[1200px] mx-auto text-center">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">How It Works</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">Accelerate Academic Breakthroughs</h2>
          <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">
            A three-step lifecycle designed to organize, research, and collaborative share notes inside your university networks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
            {/* Step 1 */}
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors" />
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 font-bold flex items-center justify-center mb-6 border border-orange-500/20">
                1
              </div>
              <h3 className="text-sm font-bold text-white mb-2">Search peer-verified guides</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Unlock instantly certified notes and lecture reviews uploaded by top performers across leading institutions worldwide.
              </p>
            </div>

            {/* Step 2 */}
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors" />
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 font-bold flex items-center justify-center mb-6 border border-orange-500/20">
                2
              </div>
              <h3 className="text-sm font-bold text-white mb-2">Interactive Study Workspace</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Synthesize instantly inside our dedicated workspace. Make real-time highlights, organize annotations, or prompt summaries.
              </p>
            </div>

            {/* Step 3 */}
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors" />
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 font-bold flex items-center justify-center mb-6 border border-orange-500/20">
                3
              </div>
              <h3 className="text-sm font-bold text-white mb-2">Share & Grow Reputations</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Upload your core summaries. Receive feedback, track down count metrics, and construct an authoritative academic file.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero CTA Footer Banner */}
      <footer className="bg-transparent text-slate-500 px-4 py-8 text-center border-t border-white/5">
        <p className="text-xs font-medium">© 2026 ScholarSync. Built for academic synthesis and peer knowledge sharing.</p>
      </footer>
    </div>
  );
}
