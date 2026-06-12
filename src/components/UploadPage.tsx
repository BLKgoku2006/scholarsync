import React, { useState, useRef } from 'react';
import { ActiveView, Note } from '../types';

interface UploadPageProps {
  onUploadSuccess: (newNote: Partial<Note>) => void;
  currentUser: { name: string; avatar: string; email: string } | null;
  setView: (view: ActiveView) => void;
}

export default function UploadPage({ onUploadSuccess, currentUser, setView }: UploadPageProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Physics');
  const [university, setUniversity] = useState('');
  const [description, setDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      simulateUpload(files[0].name);
    }
  };

  const simulateUpload = (fileName: string) => {
    setIsUploading(true);
    setUploadProgress(0);
    setUploadedFile({ name: fileName, size: '4.2 MB' });

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Auto-populate title from filename if empty
          if (!title) {
            const cleanName = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]/g, " ");
            setTitle(cleanName.replace(/\b\w/g, c => c.toUpperCase()));
          }
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      simulateUpload(files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Please fill out the Title and Abstract sections.');
      return;
    }

    const docProps: Partial<Note> = {
      title,
      subject,
      university: university || 'Global Studies Network',
      description,
      authorName: currentUser ? currentUser.name : 'Mya Collins',
      authorImage: currentUser?.avatar
    };

    onUploadSuccess(docProps);
    // Reset form
    setTitle('');
    setDescription('');
    setUniversity('');
    setUploadedFile(null);
    setUploadProgress(0);
  };

  return (
    <div id="upload-page" className="w-full max-w-[1000px] mx-auto px-4 md:px-12 py-10 bg-transparent transition-colors relative z-10">
      
      <div className="text-center mb-10">
        <p className="text-orange-500 text-xs font-bold uppercase tracking-widest font-mono">Knowledge Network</p>
        <h1 className="text-3xl font-extrabold text-white mt-1">Contribute Knowledge</h1>
        <p className="text-xs text-slate-400 mt-2 max-w-[500px] mx-auto leading-relaxed">
          Upload lecture logs, syllabus sheets, textbook outlines or summaries. Join thousands of creators empowering the next wave of scholastic development.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Upload Dropzone Container - Left columns */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xs font-bold uppercase text-white/40 tracking-widest font-mono mb-4">File Dispatch Hub</h2>
            
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-white/10 hover:border-orange-500/50 rounded-2xl p-10 text-center cursor-pointer transition-all bg-white/5 group"
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                accept=".pdf,.md,.docx,.txt"
              />

              <div className="w-14 h-14 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 duration-300 border border-orange-500/20">
                <span className="material-symbols-outlined text-orange-500 text-3xl">upload_file</span>
              </div>
              <h3 className="font-bold text-white text-xs">Drag and drop file here, or browse</h3>
              <p className="text-[10px] text-slate-400 mt-1 max-w-[280px] mx-auto">
                Supports PDF, Markdown, DOCX, or TXT up to 50MB. File content will populate the study viewer.
              </p>
            </div>

            {/* Simulated Live upload progress */}
            {uploadedFile && (
              <div className="mt-6 border border-white/5 bg-white/5 p-4 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-orange-500 text-xl">description</span>
                    <div>
                      <p className="text-xs font-bold text-white truncate max-w-[220px]">
                        {uploadedFile.name}
                      </p>
                      <p className="text-[10px] text-slate-400">{uploadedFile.size}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-orange-400">
                    {uploadProgress}%
                  </span>
                </div>

                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-500 rounded-full transition-all duration-150"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between mt-3 text-[10px] text-white/40 font-mono">
                  <span>Speed: 3.2 MB/s</span>
                  {uploadProgress === 100 && (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">check_circle</span>
                      Ready to publish
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Note Metadata Details Form - Right Columns */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="glass-panel p-6 rounded-2xl flex flex-col gap-5">
            
            <h2 className="text-xs font-bold uppercase text-white/40 tracking-widest font-mono">Repository Details</h2>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-white/45 mb-1 font-mono">Resource Title*</label>
              <input
                type="text"
                required
                placeholder="e.g. Advanced Quantum Mechanics Lecture 5"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500 text-white placeholder-white/35 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-white/45 mb-1 font-mono">Academic Category*</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0e0e11] border border-white/10 text-white rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500 transition-all cursor-pointer"
                >
                  <option value="Physics">Physics</option>
                  <option value="Business">Business</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Law">Law</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-white/45 mb-1 font-mono">University / Class</label>
                <input
                  type="text"
                  placeholder="e.g. Stanford University"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500 text-white placeholder-white/35 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-white/45 mb-1 font-mono">Abstract / Overview*</label>
              <textarea
                required
                rows={4}
                placeholder="A high-level explanation regarding what this document contains..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500 text-white placeholder-white/35 transition-all resize-none"
              ></textarea>
            </div>

            {/* Author Attribution Card */}
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10">
                <img
                  src={currentUser ? currentUser.avatar : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBno6aGaeIhL_vVXzH5-uSv99WKeiWMYzauFTAlqR52sQO6TtyAxdWUWy9en_z9_deOn82zt4TDGtWmzEFHWjdQwP29Xiaper5eWcLsd-VVntY42pi5s8_yGvwlvOTBvU0XGPwXLh-fGLlz8HcXsrFuNpkVJ95vZqAc9gUAAu_Oy6fA8l26p-tHgHaDPmGo60DcIkG1C0orgEJSyxyT0DvL_WcWds-kDHD6rSlKradRMxN92yMfonNBy9K-Arw8mvXSlzpQz2N6B4g'}
                  alt="Author"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[10px] text-white/40 font-semibold uppercase tracking-widest font-mono">Publishing Identity</p>
                <p className="text-[11px] font-bold text-white">
                  {currentUser ? currentUser.name : 'Mya Collins (Guest)'}
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className={`w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg text-xs tracking-wider transition-all uppercase flex items-center justify-center gap-2 cursor-pointer ${
                isUploading ? 'opacity-55 cursor-not-allowed' : ''
              }`}
            >
              <span className="material-symbols-outlined text-sm">publish</span>
              <span>Publish To Library</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
