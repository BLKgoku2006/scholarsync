import React, { useState, useEffect } from 'react';
import { Note, Annotation } from '../types';

interface ReaderPageProps {
  note: Note;
  onBack: () => void;
}

export default function ReaderPage({ note, onBack }: ReaderPageProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightPanelTab, setRightPanelTab] = useState<'annotations' | 'flashcards' | 'synthesis'>('annotations');
  
  // Local state for interactive persistence
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [newAnnotation, setNewAnnotation] = useState('');
  
  // Flashcards state
  const [flashcards, setFlashcards] = useState<{ q: string; a: string; flipped: boolean }[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // AI Synthesis state
  const [aiPrompts, setAiPrompts] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isAiSynthesizing, setIsAiSynthesizing] = useState(false);

  // Load persistence logic
  useEffect(() => {
    // Load annotations
    const key = `scholarsync_annotations_${note.id}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      setAnnotations(JSON.parse(stored));
    } else {
      // Default annotation for Quantum foundations
      if (note.id === 'quantum-computing-foundations') {
        const defaults = [
          { id: '1', page: 1, text: 'Remember to review topological insulator phase coherence limits before Thursday exam.', timestamp: '10:42 AM' },
          { id: '2', page: 2, text: 'Lindblad master equation models coupling rates of composite qubits to the external environment.', timestamp: '11:15 AM' }
        ];
        setAnnotations(defaults);
        localStorage.setItem(key, JSON.stringify(defaults));
      } else {
        setAnnotations([]);
      }
    }

    // Initialize Flashcards
    if (note.id === 'quantum-computing-foundations' || note.id === 'quantum-mechanics-fundamentals') {
      setFlashcards([
        { q: 'What is the NISQ era in Quantum Computing?', a: 'Noisy Intermediate-Scale Quantum era, where quantum processors have 50-100 qubits but are not yet fault-tolerant due to high error rates.', flipped: false },
        { q: 'Define Quantum Decoherence.', a: 'The loss of quantum coherence where systems interact with the environment, leading to state collapse and execution errors.', flipped: false },
        { q: 'What does the Lindblad master equation model?', a: 'The rate of a system\'s thermal coupling and bit-flip or phase-flip fluctuations within a complex Hilbert mapping.', flipped: false }
      ]);
    } else if (note.id === 'microeconomics-analysis-101') {
      setFlashcards([
        { q: 'Define Marginal Rate of Substitution (MRS)', a: 'The rate at which a consumer is willing to trade one good for another while maintaining the same utility tier.', flipped: false },
        { q: 'What is a Lagrange multiplier in consumer theory?', a: 'A mathematical optimizer designed to find competitive equilibria subject to income allocations.', flipped: false }
      ]);
    } else {
      setFlashcards([
        { q: 'What is the main topic of this paper?', a: note.description, flipped: false },
        { q: 'Who is the author?', a: note.authorName + ' (' + note.university + ')', flipped: false }
      ]);
    }

    // Set Initial AI prompt
    setAiPrompts([
      { role: 'assistant', text: `Welcome to ScholarSync Synthesis Workspace. I have analyzed "${note.title}". What would you like to review?\n\n- Generate quick revision cards\n- Explain mathematical formulas\n- Summarize abstract findings` }
    ]);
  }, [note]);

  // Handle adding custom annotations
  const handleAddAnnotation = () => {
    if (!newAnnotation.trim()) return;
    const item: Annotation = {
      id: `ann-${Date.now()}`,
      page: currentPage,
      text: newAnnotation,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updated = [...annotations, item];
    setAnnotations(updated);
    localStorage.setItem(`scholarsync_annotations_${note.id}`, JSON.stringify(updated));
    setNewAnnotation('');
  };

  const handleDeleteAnnotation = (id: string) => {
    const updated = annotations.filter(a => a.id !== id);
    setAnnotations(updated);
    localStorage.setItem(`scholarsync_annotations_${note.id}`, JSON.stringify(updated));
  };

  // Flip single card
  const handleFlipCard = (index: number) => {
    setFlashcards(prev => prev.map((card, idx) => idx === index ? { ...card, flipped: !card.flipped } : card));
  };

  // AI Prompt processing
  const handleAiPromptSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!customPrompt.trim()) return;

    const userMsg = customPrompt;
    setAiPrompts(prev => [...prev, { role: 'user', text: userMsg }]);
    setCustomPrompt('');
    setIsAiSynthesizing(true);

    // Simulate synthesis answer
    setTimeout(() => {
      let replyText = '';
      const lower = userMsg.toLowerCase();
      if (lower.includes('card') || lower.includes('flashcard')) {
        replyText = `Study Flashcard Added!\nAdded: "What are the practical limitations of ${note.subject} reviews?"\nAnswer: Based on Dr. Volkov's thesis, physical decoherence rates remain the leading bottleneck.`;
        setFlashcards(prev => [
          ...prev,
          { q: `What is the primary constraint mentioned in "${note.title}"?`, a: `Decoherence, scaling limits, and operational noise.`, flipped: false }
        ]);
      } else if (lower.includes('formula') || lower.includes('math')) {
        replyText = `Formulas detailed inside include:\n- Schrodinger wave equation for wavefunctions (Ψ)\n- Lindblad master equation for open quantum systems of density master vector (ρ).\n\nLet me know if you need step-by-step guides!`;
      } else {
        replyText = `Based on the abstract in page 1, ScholarSync synthesized: "${note.title}" establishes a framework prioritizing dynamic optimizations. It recommends active, peer-reviewed study methodologies over static reading.`;
      }

      setAiPrompts(prev => [...prev, { role: 'assistant', text: replyText }]);
      setIsAiSynthesizing(false);
    }, 1200);
  };

  // Handle active page actions
  const nextPage = () => {
    if (currentPage < (note.totalPages || 10)) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };  return (
    <div id="reader-workspace" className="absolute inset-x-0 bottom-0 top-[73px] bg-transparent flex overflow-hidden text-white/90 transition-colors">
      
      {/* 1. Left Table of Contents Sidebar */}
      {leftSidebarOpen && (
        <aside className="w-64 shrink-0 bg-[#070709]/80 backdrop-blur-md border-r border-white/5 flex flex-col justify-between transition-colors z-10">
          <div className="p-5 flex-grow overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-black uppercase text-white/40 tracking-wider">Index Directory</h2>
              <button
                onClick={() => setLeftSidebarOpen(false)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">keyboard_double_arrow_left</span>
              </button>
            </div>

            {/* Bookmarked / ToC list items */}
            <nav className="flex flex-col gap-1.5">
              <button 
                onClick={() => setCurrentPage(1)}
                className={`flex justify-between items-center px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-all cursor-pointer ${
                  currentPage === 1 ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' : 'hover:bg-white/5 text-slate-400'
                }`}
              >
                <span>Abstract / Synopses</span>
                <span className="text-[10px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-white/5 border border-white/5">P1</span>
              </button>

              {(note.sections || []).map((sect, idx) => (
                <button
                  key={sect.title}
                  onClick={() => setCurrentPage(idx + 2)}
                  className={`flex justify-between items-center px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-all cursor-pointer ${
                    currentPage === idx + 2 ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' : 'hover:bg-white/5 text-slate-400'
                  }`}
                >
                  <span className="truncate max-w-[140px]">{sect.title}</span>
                  <span className="text-[10px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-white/5 border border-white/5">P{idx + 2}</span>
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage(4)}
                className={`flex justify-between items-center px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-all cursor-pointer ${
                  currentPage === 4 ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' : 'hover:bg-white/5 text-slate-400'
                }`}
              >
                <span>Appendix / Ref Log</span>
                <span className="text-[10px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-white/5 border border-white/5">P4</span>
              </button>
            </nav>
          </div>

          {/* Quick PDF stats at bottom */}
          <div className="p-4 border-t border-white/5 bg-white/5 text-[11px] text-white/40">
            <div className="flex gap-2 items-center text-white/80 mb-1">
              <span className="material-symbols-outlined text-[15px] text-orange-500">verified</span>
              <span className="font-bold">Peer Certified File</span>
            </div>
            <p className="text-[10px] leading-relaxed">Validated by ScholarSync peer reviewers on University Registry.</p>
          </div>
        </aside>
      )}

      {/* Toggle left drawer button if closed */}
      {!leftSidebarOpen && (
        <button
          onClick={() => setLeftSidebarOpen(true)}
          className="absolute left-4 top-16 z-20 w-9 h-9 bg-[#0c0c0f]/90 border border-white/10 rounded-full flex items-center justify-center text-white shadow-md hover:bg-white/5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">keyboard_double_arrow_right</span>
        </button>
      )}

      {/* 2. Center Document Page Layout Container */}
      <main className="flex-grow flex flex-col overflow-hidden">
               {/* PDF Workspace Toolbar */}
        <div className="bg-[#09090b]/90 border-b border-white/5 px-6 py-2.5 flex items-center justify-between z-10 transition-colors shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-xs font-semibold cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
            <span className="text-xs font-bold text-white truncate max-w-[180px] md:max-w-md hidden sm:block">
              {note.title}
            </span>
          </div>

          {/* Interactive Zoom Controllers */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setZoom(prev => Math.max(50, prev - 25))}
              className="p-1 px-2 border border-white/10 hover:bg-white/5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">zoom_out</span>
            </button>
            <span className="text-xs font-semibold text-slate-300 font-mono w-10 text-center">
              {zoom}%
            </span>
            <button
              onClick={() => setZoom(prev => Math.min(200, prev + 25))}
              className="p-1 px-2 border border-white/10 hover:bg-white/5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">zoom_in</span>
            </button>
          </div>

          {/* Page Indicators & Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className={`p-1 border border-white/10 rounded-lg flex items-center ${
                currentPage === 1 ? 'opacity-30 cursor-not-allowed text-slate-500' : 'hover:bg-white/5 text-white cursor-pointer'
              }`}
            >
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <span className="text-xs font-semibold text-slate-300">
              Page {currentPage} of {note.totalPages || 10}
            </span>
            <button
              onClick={nextPage}
              disabled={currentPage === (note.totalPages || 10)}
              className={`p-1 border border-white/10 rounded-lg flex items-center ${
                currentPage === (note.totalPages || 10) ? 'opacity-30 cursor-not-allowed text-slate-500' : 'hover:bg-white/5 text-white cursor-pointer'
              }`}
            >
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Textured Sheet stage view */}
        <div className="flex-grow p-6 overflow-y-auto custom-scrollbar flex justify-center bg-transparent transition-colors">
          <div
            className="bg-[#fafbfd] text-slate-950 p-12 md:p-16 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 relative transition-all duration-300 self-start "
            style={{
              width: `${640 * (zoom / 100)}px`,
              minHeight: `${820 * (zoom / 100)}px`,
              fontSize: `${14 * (zoom / 100)}px`,
            }}
          >
            {/* Header / Watermark of file */}
            <div className="flex justify-between items-center text-[10px] font-mono border-b border-rose-100/80 pb-3 mb-6 opacity-60 text-slate-500">
              <span>{note.university.toUpperCase()} • DEPT. DIRECTORIES</span>
              <span>PAGE {currentPage} OF {note.totalPages || 10}</span>
            </div>

            {currentPage === 1 ? (
              /* PDF PAGE 1 - Abstract / Intro information */
              <div id="pdf-page-1" className="space-y-6">
                <div className="text-center">
                  <p className="text-[11px] font-bold text-orange-600 uppercase tracking-widest font-mono">
                    {note.subject} Study Document
                  </p>
                  <h1 className="font-extrabold text-2xl tracking-tight leading-tight mt-2 text-slate-900">
                    {note.title}
                  </h1>
                  <div className="flex justify-center items-center gap-2 mt-3 text-slate-500 text-[11px] font-semibold">
                    <span className="material-symbols-outlined text-xs">calendar_today</span>
                    <span>JUNE 2026</span>
                    <span>•</span>
                    <span className="material-symbols-outlined text-xs">person</span>
                    <span>Distributed by {note.authorName}</span>
                  </div>
                </div>

                {/* Simulated highlight line */}
                <div className="p-5 bg-orange-500/5 rounded-xl border-l-[3.5px] border-orange-500">
                  <h3 className="font-bold text-xs uppercase tracking-wide text-orange-600 mb-2 font-mono">Axioms Summary</h3>
                  <p className="text-xs leading-relaxed text-slate-700 italic">
                    {note.abstract || 'The research explores computational barriers, structural transformations, and real-case frameworks key to curriculum exam synthesis.'}
                  </p>
                </div>

                <div className="space-y-3 pt-4">
                  <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-1">1. Abstract</h2>
                  <p className="leading-relaxed text-slate-700 text-sm">
                    This document summarizes foundational curriculum topics necessary for standard comprehensive exams. It integrates core class definitions with practical problem sets.
                  </p>
                  <p className="leading-relaxed text-slate-700 text-sm">
                    Using curated material validation and shared reviews, this note compiles formula derivations, mathematical limits, and conceptual maps designed for structural exam readiness.
                  </p>
                </div>
              </div>
            ) : currentPage === 2 && note.sections && note.sections.length > 0 ? (
              /* PDF PAGE 2 - Custom Sections Content */
              <div id="pdf-page-2" className="space-y-6">
                <h2 className="text-xl font-extrabold text-slate-950 border-b border-slate-100 pb-1 tracking-tight">
                  {note.sections[0].title}
                </h2>
                
                <div className="space-y-4">
                  {note.sections[0].content.map((pText, pIdx) => (
                    <p key={pIdx} className="leading-relaxed text-slate-700 text-sm">
                      {pText}
                    </p>
                  ))}
                </div>

                {/* Standard math or abstract block */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 font-mono text-xs text-slate-700 space-y-2">
                  <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest">SYSTEM OPERATOR HILBERT MATRIX</p>
                  <p className="text-center font-bold text-sm my-3">
                    Ĥ |ψ(t)⟩ = iℏ ∂/∂t |ψ(t)⟩
                  </p>
                  <p className="text-[9px] text-slate-400">Equation 1.1: Core equation detailing system wave probabilities.</p>
                </div>
              </div>
            ) : currentPage === 3 && note.sections && note.sections.length > 1 ? (
              /* PDF PAGE 3 - Custom Sections with optional figure mapping */
              <div id="pdf-page-3" className="space-y-6">
                <h2 className="text-xl font-extrabold text-slate-950 border-b border-slate-100 pb-1 tracking-tight">
                  {note.sections[1].title}
                </h2>
                
                <div className="space-y-4">
                  {note.sections[1].content.map((pText, pIdx) => (
                    <p key={pIdx} className="leading-relaxed text-slate-700 text-sm">
                      {pText}
                    </p>
                  ))}
                </div>

                {/* Displaying figure */}
                {note.figureImage && (
                  <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 flex flex-col items-center">
                    <img
                      src={note.figureImage}
                      alt="Trapped-ion figure"
                      className="w-full max-w-[420px] rounded object-cover h-36 border border-slate-200"
                    />
                    <p className="text-[10px] text-slate-500 text-center mt-2.5 leading-relaxed max-w-[380px]">
                      {note.figureCaption || 'Figure 1: Numerical analysis values.'}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* DEFAULT FALLBACK PAGES - generic clean reading content */
              <div id="pdf-fallback-page" className="space-y-6">
                <h2 className="text-xl font-extrabold text-slate-950 border-b border-slate-100 pb-1 tracking-tight">
                  Section 3: Practical Applications and Summary
                </h2>

                <p className="leading-relaxed text-slate-700 text-sm">
                  To establish structural coherence, we evaluate practical exercises and historical case logs relevant for this session. Understanding the limitations under realistic parameters yields better retention.
                </p>

                <div className="p-4 bg-amber-50/50 rounded-xl border-l-4 border-amber-400 font-mono text-[11px] text-amber-900 leading-relaxed">
                  <strong>Revision Hook:</strong> Memorizing the equations in this guide ensures full proficiency for the analytical questions on general midterms. Take special note of boundary conditions!
                </div>

                <p className="leading-relaxed text-slate-700 text-sm">
                  For further studies, consult with the course assistant or reference listed academic folders located inside the system index directories.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 3. Right Sidebar - Annotations, Flashcards or AI Synthesis */}
      <aside className="w-80 shrink-0 bg-[#070709]/80 backdrop-blur-md border-l border-white/5 flex flex-col transition-colors z-10">
        
        {/* Panel Tabs Header */}
        <div className="grid grid-cols-3 border-b border-white/5 bg-white/5 p-1">
          <button
            onClick={() => setRightPanelTab('annotations')}
            className={`py-3.5 text-[10px] font-black uppercase tracking-widest text-center cursor-pointer transition-all ${
              rightPanelTab === 'annotations'
                ? 'bg-orange-500/10 border-b-2 border-orange-500 text-orange-400'
                : 'text-white/40 hover:text-white/75'
            }`}
          >
            Notes
          </button>
          
          <button
            onClick={() => setRightPanelTab('flashcards')}
            className={`py-3.5 text-[10px] font-black uppercase tracking-widest text-center cursor-pointer transition-all ${
              rightPanelTab === 'flashcards'
                ? 'bg-orange-500/10 border-b-2 border-orange-500 text-orange-400'
                : 'text-white/40 hover:text-white/75'
            }`}
          >
            Flashcards
          </button>

          <button
            onClick={() => setRightPanelTab('synthesis')}
            className={`py-3.5 text-[10px] font-black uppercase tracking-widest text-center cursor-pointer transition-all ${
              rightPanelTab === 'synthesis'
                ? 'bg-orange-500/10 border-b-2 border-orange-500 text-orange-400'
                : 'text-white/40 hover:text-white/75'
            }`}
          >
            Synthesis
          </button>
        </div>

        {/* Dynamic content panels */}
        <div className="flex-grow overflow-y-auto p-5 custom-scrollbar">
          
          {/* TAB 1: Annotations and Custom Notes */}
          {rightPanelTab === 'annotations' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center font-mono">
                <h3 className="text-xs font-bold uppercase text-white/40 tracking-wider">Page Annotations</h3>
                <span className="text-[10px] bg-orange-500/10 border border-orange-500/20 text-orange-400 px-2.5 py-1 rounded-full font-bold">
                  {annotations.length} entries
                </span>
              </div>

              {/* Add Annotation input form */}
              <div className="space-y-2">
                <textarea
                  value={newAnnotation}
                  onChange={(e) => setNewAnnotation(e.target.value)}
                  placeholder={`Write note for Page ${currentPage}...`}
                  rows={2}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500 text-white placeholder-white/35 transition-all resize-none"
                ></textarea>
                <button
                  onClick={handleAddAnnotation}
                  className="w-full py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer"
                >
                  Save Note Annotation
                </button>
              </div>

              <div className="border-t border-white/5 pt-4 space-y-3">
                {annotations.length > 0 ? (
                  annotations.map((ann) => (
                    <div
                      key={ann.id}
                      className="bg-white/5 p-3.5 rounded-xl border border-white/5 relative group transition-colors"
                    >
                      <button
                        onClick={() => handleDeleteAnnotation(ann.id)}
                        className="absolute top-2.5 right-2.5 text-white/40 hover:text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-xs">delete</span>
                      </button>

                      <div className="flex items-center gap-1 text-[9px] font-mono font-bold text-white/40 mb-1.5 uppercase">
                        <span className="bg-orange-500/10 text-orange-400 px-1.5 py-0.5 rounded border border-orange-500/20">
                          Page {ann.page}
                        </span>
                        <span>•</span>
                        <span>{ann.timestamp}</span>
                      </div>
                      
                      <p className="text-xs text-white/85 leading-relaxed">{ann.text}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <span className="material-symbols-outlined text-white/20 text-3xl mb-1.5 font-light">edit_note</span>
                    <p className="text-xs font-bold text-white/40">No Annotations Yet</p>
                    <p className="text-[10px] text-white/30 max-w-[180px] mx-auto mt-0.5">
                      Type above to write notes tied directly to page contexts.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Study Flashcards */}
          {rightPanelTab === 'flashcards' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center font-mono">
                <h3 className="text-xs font-bold uppercase text-white/40 tracking-wider">Flashcard Deck</h3>
                <span className="text-[10px] bg-orange-500/10 border border-orange-500/20 text-orange-400 px-2.5 py-1 rounded-full font-bold">
                  {currentCardIndex + 1}/{flashcards.length} cards
                </span>
              </div>

              {/* Study Card UI with flip */}
              {flashcards.length > 0 ? (
                <div className="space-y-6">
                  <div
                    onClick={() => handleFlipCard(currentCardIndex)}
                    className={`h-48 rounded-2xl p-6 flex flex-col justify-between cursor-pointer border relative transition-all duration-300 select-none ${
                      flashcards[currentCardIndex].flipped
                        ? 'bg-[#0f0f12] border-orange-500/30 text-white shadow-[0_4px_25px_rgba(249,115,22,0.15)]'
                        : 'bg-white/5 border-white/10 hover:border-orange-500/40 text-white'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[9px] font-mono tracking-widest font-bold text-white/45">
                      <span>{flashcards[currentCardIndex].flipped ? 'ANSWER STATE' : 'QUESTION CUE'}</span>
                      <span className="material-symbols-outlined text-xs">autorenew</span>
                    </div>

                    <div className="my-auto py-2">
                      <p className="text-xs font-semibold leading-relaxed text-center">
                        {flashcards[currentCardIndex].flipped
                          ? flashcards[currentCardIndex].a
                          : flashcards[currentCardIndex].q}
                      </p>
                    </div>

                    <p className="text-[9px] text-white/40 font-bold tracking-widest text-center border-t border-white/5 pt-2 uppercase font-mono">
                      Click card to flip
                    </p>
                  </div>

                  {/* Navigation controls */}
                  <div className="flex justify-between items-center gap-4">
                    <button
                      onClick={() => setCurrentCardIndex(prev => Math.max(0, prev - 1))}
                      disabled={currentCardIndex === 0}
                      className={`text-xs py-2 px-3 border border-white/10 rounded-lg font-bold flex items-center gap-1 text-white ${
                        currentCardIndex === 0 ? 'opacity-30 cursor-not-allowed font-medium' : 'hover:bg-white/5 cursor-pointer font-bold'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">west</span>
                      <span>Prev</span>
                    </button>

                    <button
                      onClick={() => setCurrentCardIndex(prev => Math.min(flashcards.length - 1, prev + 1))}
                      disabled={currentCardIndex === flashcards.length - 1}
                      className={`text-xs py-2 px-3 border border-white/10 rounded-lg font-bold flex items-center gap-1 text-white ${
                        currentCardIndex === flashcards.length - 1 ? 'opacity-30 cursor-not-allowed font-medium' : 'hover:bg-white/5 cursor-pointer font-bold'
                      }`}
                    >
                      <span>Next</span>
                      <span className="material-symbols-outlined text-sm">east</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 text-white/40">
                  <span className="material-symbols-outlined text-2xl font-light">style</span>
                  <p className="text-xs font-bold mt-1">Empty Deck</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: AI Workspace Synthesis */}
          {rightPanelTab === 'synthesis' && (
            <div className="flex flex-col h-full space-y-4 font-sans">
              
              <div className="flex justify-between items-center font-mono">
                <h3 className="text-xs font-bold uppercase text-white/40 tracking-wider">Synthesis Engine</h3>
                <span className="material-symbols-outlined text-sm text-orange-500 animate-pulse">chat_bubble</span>
              </div>

              {/* Chat Stream logs */}
              <div className="space-y-3 bg-[#0a0a0c]/40 p-4 rounded-xl border border-white/5 h-[300px] overflow-y-auto custom-scrollbar flex flex-col gap-2.5">
                {aiPrompts.map((msg, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg max-w-[90%] text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-orange-500 text-white font-medium self-end'
                        : 'bg-white/10 border border-white/5 text-white self-start whitespace-pre-wrap'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}

                {isAiSynthesizing && (
                  <div className="bg-white/5 border border-white/5 p-3 rounded-lg text-xs text-white/50 flex items-center gap-2 self-start animate-pulse">
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    <span>Analyzing thesis...</span>
                  </div>
                )}
              </div>

              {/* AI action chips helpers */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setCustomPrompt('Explain the core mathematical formula in this chapter.');
                  }}
                  className="bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 text-[10px] font-bold px-2 py-1 rounded transition-colors cursor-pointer"
                >
                  Explain Formula ⚡
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCustomPrompt('Generate a new revision flashcard on this.');
                  }}
                  className="bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 text-[10px] font-bold px-2 py-1 rounded transition-colors cursor-pointer"
                >
                  Generate Card ⚡
                </button>
              </div>

              {/* Input dispatch bar */}
              <form onSubmit={handleAiPromptSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask ScholarSync AI..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="flex-grow px-3 py-2 bg-[#0c0c0f]/80 border border-white/10 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500 text-white placeholder-white/35 transition-all"
                />
                <button
                  type="submit"
                  className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">send</span>
                </button>
              </form>
            </div>
          )}

        </div>
      </aside>

    </div>
  );
}
