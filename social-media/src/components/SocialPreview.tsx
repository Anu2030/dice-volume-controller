import React, { useState } from 'react';
import { AnalysisReport } from '../services/contentAnalyzer';
import { Linkedin, Twitter, Instagram, Heart, MessageCircle, Share2, Repeat2, MoreHorizontal, ThumbsUp, Send, Monitor } from 'lucide-react';

interface SocialPreviewProps {
  content: string;
  report: AnalysisReport;
}

export const SocialPreview: React.FC<SocialPreviewProps> = ({ content, report }) => {
  const [activeTab, setActiveTab] = useState<'linkedin' | 'twitter' | 'instagram'>('linkedin');

  const cleanText = content || 'Preview your extracted post content here...';
  const charCount = cleanText.length;

  return (
    <div className="glass-panel rounded-2xl border border-white/6 p-5 neon-border-hover animate-slide-up-delay-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 border-b border-white/5 pb-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center">
            <Monitor className="w-3.5 h-3.5 text-white" />
          </div>
          Live Platform Feed Simulator
        </h3>

        {/* Tab Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-black/30 border border-white/5">
          {/* LinkedIn */}
          <button
            onClick={() => setActiveTab('linkedin')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              activeTab === 'linkedin'
                ? 'text-white shadow-lg'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            style={activeTab === 'linkedin' ? {
              background: 'linear-gradient(135deg, #0a66c2, #1a88e0)',
              boxShadow: '0 0 15px rgba(10, 102, 194, 0.4)',
            } : {}}
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">LinkedIn</span>
          </button>

          {/* Twitter */}
          <button
            onClick={() => setActiveTab('twitter')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              activeTab === 'twitter'
                ? 'text-white shadow-lg'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            style={activeTab === 'twitter' ? {
              background: 'linear-gradient(135deg, #000000, #1a1a2e)',
              boxShadow: '0 0 15px rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255,255,255,0.1)',
            } : {}}
          >
            <Twitter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Twitter / X</span>
          </button>

          {/* Instagram */}
          <button
            onClick={() => setActiveTab('instagram')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
              activeTab === 'instagram'
                ? 'text-white shadow-lg'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            style={activeTab === 'instagram' ? {
              background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
              boxShadow: '0 0 15px rgba(253, 29, 29, 0.3)',
            } : {}}
          >
            <Instagram className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Instagram</span>
          </button>
        </div>
      </div>

      {/* Feed Card Preview */}
      <div className="flex justify-center">
        {/* ─── LINKEDIN ─── */}
        {activeTab === 'linkedin' && (
          <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-white/5"
            style={{ background: 'linear-gradient(160deg, #1a2238, #1e2a45)', fontFamily: 'system-ui, sans-serif' }}>
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-sm text-white shrink-0"
                  style={{ background: 'linear-gradient(135deg, #0a66c2, #1a88e0)' }}>
                  AM
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h5 className="text-sm font-bold text-slate-100">Alex Morgan</h5>
                    <span className="text-[10px] text-slate-400 font-medium">• 1st</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Senior Tech Lead • Content & Growth</p>
                  <p className="text-[10px] text-slate-500">1h • 🌐</p>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-slate-400" />
            </div>

            {/* Post body */}
            <div className="px-4 pb-3 text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">{cleanText}</div>

            {/* Stats bar */}
            <div className="px-4 py-2.5 flex items-center justify-between text-[11px] text-slate-400 border-t border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-[8px] text-white">👍</span>
                <span className="w-4 h-4 rounded-full bg-green-600 flex items-center justify-center text-[8px] text-white">💡</span>
                <span>142</span>
              </div>
              <span>38 comments • 12 reposts</span>
            </div>

            {/* Actions */}
            <div className="px-2 py-1 flex justify-around text-[11px] font-semibold text-slate-400">
              {[
                { icon: ThumbsUp, label: 'Like' },
                { icon: MessageCircle, label: 'Comment' },
                { icon: Repeat2, label: 'Repost' },
                { icon: Send, label: 'Send' },
              ].map(({ icon: Icon, label }) => (
                <button key={label} className="flex items-center gap-1 py-2 px-3 rounded-lg hover:bg-white/5 transition-colors">
                  <Icon className="w-3.5 h-3.5" /> {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ─── TWITTER ─── */}
        {activeTab === 'twitter' && (
          <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: '#000000', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="p-4 flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 flex items-center justify-center font-black text-xs shrink-0">
                𝕏
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-xs truncate">
                    <span className="font-black text-white">Alex Morgan</span>
                    <span className="text-slate-500">@alexmorgan_dev • 2h</span>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-slate-600 shrink-0" />
                </div>

                <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed mb-3">{cleanText}</p>

                {charCount > 280 && (
                  <div className="mb-3 p-2.5 rounded-xl text-[11px] font-semibold flex items-center gap-2"
                    style={{ background: 'rgba(249, 115, 22, 0.1)', border: '1px solid rgba(249, 115, 22, 0.25)', color: '#fdba74' }}>
                    ⚠️ {charCount} chars — Exceeds 280 limit by {charCount - 280} chars. Consider a Twitter thread!
                  </div>
                )}

                {charCount <= 280 && (
                  <div className="mb-3 p-2 rounded-xl text-[11px] flex items-center gap-1.5"
                    style={{ background: 'rgba(132, 204, 22, 0.08)', border: '1px solid rgba(132, 204, 22, 0.2)', color: '#bef264' }}>
                    ✓ Fits single tweet perfectly ({charCount}/280 chars)
                  </div>
                )}

                <div className="flex items-center justify-between max-w-xs text-[11px] text-slate-500 pt-1">
                  <button className="flex items-center gap-1 hover:text-sky-400 transition-colors">
                    <MessageCircle className="w-3.5 h-3.5" /> 24
                  </button>
                  <button className="flex items-center gap-1 hover:text-emerald-400 transition-colors">
                    <Repeat2 className="w-3.5 h-3.5" /> 8
                  </button>
                  <button className="flex items-center gap-1 hover:text-pink-400 transition-colors">
                    <Heart className="w-3.5 h-3.5" /> 184
                  </button>
                  <button className="flex items-center gap-1 hover:text-sky-400 transition-colors">
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── INSTAGRAM ─── */}
        {activeTab === 'instagram' && (
          <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)' }}>
            {/* Header */}
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-0.5 rounded-full" style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
                  <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[10px] font-black">AP</div>
                </div>
                <div>
                  <p className="text-xs font-bold text-white">alex.post.creator</p>
                  <p className="text-[10px] text-slate-500">Sponsored</p>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-slate-400" />
            </div>

            {/* "Image" placeholder */}
            <div className="w-full h-52 flex flex-col items-center justify-center relative"
              style={{ background: 'linear-gradient(135deg, #1a0533, #0d1b3e, #0a2233)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="absolute inset-0 grid-pattern opacity-30" />
              <div className="relative text-center">
                <div className="text-5xl mb-3 float-anim">📸</div>
                <div className="text-xs text-slate-500 font-medium">Post Image / Graphic</div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3.5">
                  <Heart className="w-6 h-6 cursor-pointer hover:text-rose-500 text-white transition-colors" />
                  <MessageCircle className="w-6 h-6 cursor-pointer hover:text-indigo-400 text-white transition-colors" />
                  <Send className="w-6 h-6 cursor-pointer hover:text-cyan-400 text-white transition-colors" />
                </div>
              </div>
              <p className="text-xs font-bold text-white mb-1.5">1,248 likes</p>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-white mr-1.5">alex.post.creator</span>
                <span className="line-clamp-3 whitespace-pre-wrap">{cleanText}</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-2">View all 84 comments</p>
            </div>
          </div>
        )}
      </div>

      {/* Platform fit note */}
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
        <span>Viewing: <strong className="text-slate-300 capitalize">{activeTab}</strong> Feed Preview</span>
        <span>{activeTab === 'twitter' && charCount > 280 ? '⚠️ Exceeds character limit' : '✅ Content looks great!'}</span>
      </div>
    </div>
  );
};
