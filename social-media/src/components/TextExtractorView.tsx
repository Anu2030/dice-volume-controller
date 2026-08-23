import React, { useState } from 'react';
import { Copy, Check, Edit3, Eye, FileCheck, Sparkles } from 'lucide-react';

interface TextExtractorViewProps {
  extractedText: string;
  onTextChange: (newText: string) => void;
  sourceType: 'pdf' | 'ocr' | 'sample' | 'manual';
  confidence?: number;
  pageCount?: number;
}

export const TextExtractorView: React.FC<TextExtractorViewProps> = ({
  extractedText,
  onTextChange,
  sourceType,
  confidence,
  pageCount,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(extractedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getSourceBadge = () => {
    switch (sourceType) {
      case 'pdf':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg chip-pink text-xs font-bold">
            <FileCheck className="w-3.5 h-3.5" /> PDF Parsed • {pageCount || 1} {(pageCount || 1) === 1 ? 'Page' : 'Pages'}
          </span>
        );
      case 'ocr':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg chip-purple text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> OCR Extracted • {confidence || 95}% Confidence
          </span>
        );
      case 'sample':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg chip-cyan text-xs font-bold">
            ⚡ Demo Sample Active
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-bold">
            ✏️ Manual Editor
          </span>
        );
    }
  };

  return (
    <div className="rounded-2xl border border-white/6 glass-panel overflow-hidden neon-border-hover animate-slide-up-delay-2">
      {/* Header Bar */}
      <div className="px-5 py-3.5 border-b border-white/5 flex items-center justify-between"
        style={{ background: 'rgba(20, 10, 40, 0.5)' }}>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
          <h3 className="text-sm font-bold text-slate-200">Extracted Post Content</h3>
          {getSourceBadge()}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              isEditing
                ? 'border-purple-500/50 text-purple-300 glow-purple'
                : 'border-white/10 text-slate-300 hover:border-purple-500/30 bg-white/5'
            }`}
            style={isEditing ? { background: 'rgba(168, 85, 247, 0.15)' } : {}}
          >
            {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{isEditing ? 'Preview Mode' : 'Edit Text'}</span>
          </button>

          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              copied
                ? 'border-lime-500/50 text-lime-400'
                : 'border-white/10 text-slate-300 hover:border-cyan-500/30 bg-white/5'
            }`}
            style={copied ? { background: 'rgba(132, 204, 22, 0.1)' } : {}}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied! ✓' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5">
        {isEditing ? (
          <div>
            <textarea
              value={extractedText}
              onChange={(e) => onTextChange(e.target.value)}
              rows={9}
              className="w-full rounded-xl p-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none font-mono leading-relaxed resize-y"
              style={{
                background: 'rgba(5, 8, 16, 0.8)',
                border: '1px solid rgba(168, 85, 247, 0.25)',
                boxShadow: 'inset 0 0 20px rgba(168, 85, 247, 0.03)',
              }}
              placeholder="Paste or edit your social media post text here..."
            />
            <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-purple-500" />
              Changes re-run the AI engagement analysis instantly.
            </p>
          </div>
        ) : (
          <div
            className="rounded-xl p-5 min-h-[160px] max-h-[320px] overflow-y-auto"
            style={{
              background: 'rgba(5, 8, 16, 0.7)',
              border: '1px solid rgba(255, 255, 255, 0.04)',
            }}
          >
            {extractedText ? (
              <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                {extractedText}
              </p>
            ) : (
              <div className="flex flex-col items-center justify-center h-full py-10 gap-3 text-slate-600">
                <div className="text-3xl float-anim">📋</div>
                <p className="text-sm">No content yet. Upload a document or choose a sample above.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
