import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, AlertCircle, CheckCircle2, Loader2, RefreshCw, Sparkles } from 'lucide-react';

interface FileUploadProps {
  onFileSelected: (file: File) => void;
  isProcessing: boolean;
  processingProgress: number;
  processingStatus: string;
  activeFile: File | null;
  error: string | null;
  onClear: () => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelected,
  isProcessing,
  processingProgress,
  processingStatus,
  activeFile,
  error,
  onClear,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelected(e.target.files[0]);
    }
  };

  const isPdf = activeFile?.type === 'application/pdf' || activeFile?.name.endsWith('.pdf');

  return (
    <div className="w-full animate-slide-up">
      {!activeFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative group cursor-pointer rounded-3xl p-10 sm:p-14 text-center transition-all duration-500 overflow-hidden ${
            isDragOver
              ? 'border-2 border-purple-400 scale-[1.02]'
              : 'border-2 border-dashed border-white/10 hover:border-purple-500/40'
          }`}
          style={{
            background: isDragOver
              ? 'rgba(168, 85, 247, 0.08)'
              : 'rgba(10, 12, 25, 0.6)',
          }}
        >
          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-purple-500/40 rounded-tl-3xl pointer-events-none transition-all duration-500 group-hover:w-24 group-hover:h-24 group-hover:border-purple-400" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-500/40 rounded-br-3xl pointer-events-none transition-all duration-500 group-hover:w-24 group-hover:h-24 group-hover:border-cyan-400" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-pink-500/30 rounded-tr-3xl pointer-events-none transition-all duration-500 group-hover:border-pink-400" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-lime-500/30 rounded-bl-3xl pointer-events-none transition-all duration-500 group-hover:border-lime-400" />

          {/* Grid pattern */}
          <div className="absolute inset-0 grid-pattern opacity-50 pointer-events-none" />

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,image/png,image/jpeg,image/jpg,image/webp"
            className="hidden"
            onChange={handleFileInputChange}
          />

          <div className="relative z-10 flex flex-col items-center justify-center gap-5">
            {/* Animated icon with multiple rings */}
            <div className="relative float-anim">
              {/* Outer ping rings */}
              <div className="absolute inset-0 rounded-full bg-purple-500/10 scale-150 animate-ping" style={{ animationDuration: '3s' }} />
              <div className="absolute inset-0 rounded-full bg-cyan-500/10 scale-125 animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }} />

              <div className="relative w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(6,182,212,0.2))' }}>
                <div className="absolute inset-0 rounded-2xl"
                  style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', opacity: 0.15 }} />
                <UploadCloud className="w-10 h-10 relative z-10"
                  style={{ color: isDragOver ? '#d8b4fe' : '#a78bfa' }} />
              </div>

              {/* Orbiting icons */}
              <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-tr from-pink-600 to-rose-500 flex items-center justify-center text-[13px] shadow-lg shadow-pink-500/30 animate-bounce">
                📄
              </div>
              <div className="absolute -bottom-2 -left-2 w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-600 to-teal-500 flex items-center justify-center text-[13px] shadow-lg shadow-cyan-500/30"
                style={{ animation: 'bounce 1s 0.3s infinite' }}>
                🖼️
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text-animated transition-all">
                {isDragOver ? '🎯 Drop it right here!' : 'Drop your document here'}
              </h3>
              <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                Upload <span className="text-pink-400 font-semibold">PDFs</span> or{' '}
                <span className="text-cyan-400 font-semibold">Images</span> (scanned posts, infographics) for AI-powered content extraction & analysis.
              </p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold chip-pink flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> PDF Documents (.pdf)
              </span>
              <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold chip-cyan flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5" /> OCR Images (.png, .jpg, .webp)
              </span>
            </div>

            <div className="mt-1 px-6 py-2.5 rounded-xl btn-gradient text-white text-sm font-semibold shadow-lg shadow-purple-600/30 group-hover:shadow-purple-500/50 transition-all">
              <span>Browse Files or Drop Here</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/8 glass-panel p-5 neon-border-hover">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                isPdf
                  ? 'bg-gradient-to-tr from-pink-600/20 to-rose-500/20 border border-pink-500/20'
                  : 'bg-gradient-to-tr from-purple-600/20 to-cyan-500/20 border border-purple-500/20'
              }`}>
                {isPdf ? '📄' : '🖼️'}
              </div>
              <div className="overflow-hidden">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-slate-200 truncate text-sm">{activeFile.name}</h4>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md chip-purple">
                    {(activeFile.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isPdf ? '📋 PDF Text Layer Extraction via pdfjs-dist' : '🔬 Tesseract.js OCR Engine Running'}
                </p>
              </div>
            </div>

            <button
              onClick={onClear}
              disabled={isProcessing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 hover:border-purple-500/30 transition-all disabled:opacity-40 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              New Upload
            </button>
          </div>

          {/* Processing Progress */}
          {isProcessing && (
            <div className="mt-4 p-4 rounded-2xl bg-black/30 border border-purple-500/20 scan-effect">
              <div className="flex items-center justify-between text-xs mb-3">
                <div className="flex items-center gap-2 font-medium">
                  <div className="flex gap-1">
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-purple-400 inline-block" />
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-pink-400 inline-block" />
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
                  </div>
                  <span className="gradient-text font-bold">{processingStatus || 'Processing...'}</span>
                </div>
                <span className="font-mono font-black text-purple-400 text-sm">{processingProgress}%</span>
              </div>

              <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden border border-white/5">
                <div
                  className="h-full rounded-full progress-bar-animated transition-all duration-300"
                  style={{
                    width: `${processingProgress}%`,
                    background: 'linear-gradient(90deg, #7c3aed, #ec4899, #06b6d4)',
                  }}
                />
              </div>
            </div>
          )}

          {/* Success */}
          {!isProcessing && !error && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-lime-400/5 border border-lime-400/20 mt-3">
              <CheckCircle2 className="w-5 h-5 text-lime-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-lime-400">Extraction Complete! 🎉</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Text successfully extracted and analysis is live below.</p>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 mt-3">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <p className="text-xs text-rose-300">{error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
