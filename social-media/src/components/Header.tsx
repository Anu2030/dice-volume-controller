import React from 'react';
import { Sparkles, FileText, Cpu, BarChart3, Github, Zap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 flex items-center justify-center shadow-lg glow-purple">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            {/* Ping dot */}
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-lime-400">
              <span className="absolute inset-0 rounded-full bg-lime-400 animate-ping opacity-75" />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight gradient-text">
                Social Pulse
              </h1>
              <span className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full chip-purple">
                AI ✦
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Content Analyzer & Engagement Engine</p>
          </div>
        </div>

        {/* Feature Pills */}
        <div className="hidden lg:flex items-center gap-3 text-xs font-medium">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full chip-cyan">
            <FileText className="w-3.5 h-3.5" />
            <span>PDF Parser</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full chip-purple">
            <Cpu className="w-3.5 h-3.5" />
            <span>Tesseract OCR</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full chip-lime">
            <Zap className="w-3.5 h-3.5" />
            <span>AI Scoring</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full chip-pink">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Live Feed Sim</span>
          </div>
        </div>

        {/* GitHub Link */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white transition-all border border-white/10 hover:border-purple-500/40 hover:shadow-sm hover:shadow-purple-500/20"
        >
          <Github className="w-4 h-4" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  );
};
