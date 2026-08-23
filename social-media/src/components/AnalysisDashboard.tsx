import React, { useEffect, useRef } from 'react';
import { AnalysisReport } from '../services/contentAnalyzer';
import {
  Zap,
  Target,
  TrendingUp,
  Lightbulb,
  Hash,
  Clock,
  BookOpen,
  BarChart2,
  CheckCircle2,
  AlertTriangle,
  Info,
  MessageSquare,
  Flame,
  Star,
} from 'lucide-react';

interface AnalysisDashboardProps {
  report: AnalysisReport;
  onAddHashtag: (tag: string) => void;
}

// Animated Score Ring Component
const ScoreRing: React.FC<{ score: number }> = ({ score }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return ['#84cc16', '#10b981'];
    if (s >= 60) return ['#a855f7', '#06b6d4'];
    return ['#f97316', '#ef4444'];
  };
  const [c1, c2] = getColor(score);

  return (
    <div className="relative w-32 h-32 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        {/* Background ring */}
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
        {/* Glow ring (thicker, blurred) */}
        <circle
          cx="50" cy="50" r={radius} fill="none"
          stroke={c1} strokeWidth="3" opacity="0.2"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          filter="blur(4px)"
        />
        {/* Main progress ring */}
        <circle
          cx="50" cy="50" r={radius} fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${circumference}`}
          style={{
            stroke: `url(#scoreGrad-${score})`,
            strokeDashoffset: offset,
            transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
        <defs>
          <linearGradient id={`scoreGrad-${score}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
      </svg>
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black leading-none" style={{ color: c1 }}>{score}</span>
        <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mt-0.5">/ 100</span>
      </div>
    </div>
  );
};

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ report, onAddHashtag }) => {
  const { engagementScore, hookRating, hookFeedback, toneBreakdown, metrics, suggestions, suggestedHashtags, keyThemes, sentiment } = report;

  const getHookStyle = () => {
    if (hookRating === 'Strong') return { label: '🔥 Strong Hook', cls: 'chip-lime', bar: '#84cc16' };
    if (hookRating === 'Moderate') return { label: '⚡ Moderate Hook', cls: 'chip-purple', bar: '#a855f7' };
    return { label: '💤 Weak Hook', cls: 'chip-pink', bar: '#ec4899' };
  };
  const hookStyle = getHookStyle();

  const getSentimentEmoji = () => {
    if (sentiment === 'Positive') return '😊 Positive';
    if (sentiment === 'Urgent') return '🚨 Urgent';
    if (sentiment === 'Informative') return '📚 Informative';
    return '😐 Neutral';
  };

  return (
    <div className="space-y-5 animate-slide-up-delay-3">
      {/* ── TOP ROW: Score ring + metric cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Score Card */}
        <div
          className="glass-panel rounded-2xl p-5 border border-white/6 neon-border-hover card-hover col-span-1 md:col-span-2 lg:col-span-1 flex items-center gap-5 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 100% 100%, rgba(168,85,247,0.3) 0%, transparent 60%)' }} />
          <ScoreRing score={engagementScore} />
          <div>
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest flex items-center gap-1">
              <Zap className="w-3 h-3 text-yellow-400" /> Engagement Score
            </span>
            <div className={`mt-1.5 px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              engagementScore >= 80 ? 'chip-lime' : engagementScore >= 60 ? 'chip-purple' : 'chip-pink'
            }`}>
              <TrendingUp className="w-3.5 h-3.5" />
              {engagementScore >= 80 ? 'High Viral Potential 🚀' : engagementScore >= 60 ? 'Good Reach 📈' : 'Needs Optimization ⚠️'}
            </div>
            <p className="text-[11px] text-slate-500 mt-2 leading-relaxed max-w-[140px]">
              Based on hook, formatting, length & structure.
            </p>
          </div>
        </div>

        {/* Hook Card */}
        <div className="glass-panel rounded-2xl p-5 border border-white/6 neon-border-hover card-hover relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-20 pointer-events-none"
            style={{ background: `radial-gradient(circle, ${hookStyle.bar}, transparent 70%)`, transform: 'translate(30%, -30%)' }} />
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest flex items-center gap-1">
              <Target className="w-3 h-3 text-pink-400" /> Hook Rating
            </span>
          </div>
          <span className={`px-3 py-1.5 rounded-xl text-xs font-black ${hookStyle.cls}`}>{hookStyle.label}</span>
          <p className="text-xs text-slate-400 mt-3 leading-relaxed">{hookFeedback}</p>
        </div>

        {/* Sentiment + Readability */}
        <div className="glass-panel rounded-2xl p-5 border border-white/6 neon-border-hover card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-cyan-400" /> Readability
            </span>
          </div>
          <div className="text-2xl font-black gradient-text mb-1">{metrics.readabilityGrade}</div>
          <div className="flex items-center gap-2 text-xs mb-3">
            <span className="chip-cyan px-2 py-0.5 rounded-md font-semibold">{getSentimentEmoji()}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-500" />{metrics.readingTimeSec}s read</span>
            <span>•</span>
            <span>{metrics.sentenceCount} sentences</span>
          </div>
        </div>

        {/* Post Density */}
        <div className="glass-panel rounded-2xl p-5 border border-white/6 neon-border-hover card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest flex items-center gap-1">
              <BarChart2 className="w-3 h-3 text-pink-400" /> Post Density
            </span>
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-3xl font-black text-white">{metrics.wordCount}</span>
            <span className="text-xs text-slate-400">words</span>
            <span className="text-slate-600 mx-1">/</span>
            <span className="text-xl font-bold text-slate-300">{metrics.charCount}</span>
            <span className="text-xs text-slate-400">chars</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip-pink text-[11px] px-2 py-0.5 rounded-md font-semibold">{metrics.emojiCount} Emojis</span>
            <span className="chip-cyan text-[11px] px-2 py-0.5 rounded-md font-semibold">{metrics.questionCount} ?</span>
            <span className="chip-purple text-[11px] px-2 py-0.5 rounded-md font-semibold">{metrics.hashtagCount} #tags</span>
          </div>
        </div>
      </div>

      {/* ── MIDDLE ROW: Tone + Hashtags ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Tone Analysis */}
        <div className="glass-panel rounded-2xl border border-white/6 p-6 neon-border-hover card-hover">
          <h4 className="text-sm font-bold text-slate-200 mb-5 flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
              <MessageSquare className="w-3.5 h-3.5 text-white" />
            </div>
            Tone & Style DNA Profile
          </h4>

          <div className="space-y-4">
            {/* Professional */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300 flex items-center gap-1.5">💼 Professional & Business</span>
                <span className="font-mono font-black" style={{ color: '#3b82f6' }}>{toneBreakdown.professional}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full tone-bar-pro transition-all duration-1000"
                  style={{ width: `${toneBreakdown.professional}%` }}
                />
              </div>
            </div>

            {/* Conversational */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300 flex items-center gap-1.5">💬 Conversational & Story</span>
                <span className="font-mono font-black" style={{ color: '#ec4899' }}>{toneBreakdown.conversational}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full tone-bar-conv transition-all duration-1000"
                  style={{ width: `${toneBreakdown.conversational}%` }}
                />
              </div>
            </div>

            {/* Educational */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300 flex items-center gap-1.5">📚 Educational & Value</span>
                <span className="font-mono font-black" style={{ color: '#10b981' }}>{toneBreakdown.educational}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full tone-bar-edu transition-all duration-1000"
                  style={{ width: `${toneBreakdown.educational}%` }}
                />
              </div>
            </div>

            {/* Promotional */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300 flex items-center gap-1.5">📣 Promotional & Direct</span>
                <span className="font-mono font-black" style={{ color: '#f59e0b' }}>{toneBreakdown.promotional}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full tone-bar-promo transition-all duration-1000"
                  style={{ width: `${toneBreakdown.promotional}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hashtag Generator */}
        <div className="glass-panel rounded-2xl border border-white/6 p-6 neon-border-hover card-hover">
          <h4 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center">
              <Hash className="w-3.5 h-3.5 text-white" />
            </div>
            AI Hashtag Recommender
          </h4>

          {/* Key Themes */}
          <div className="mb-4">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">🔍 Detected Key Topics</p>
            <div className="flex flex-wrap gap-2">
              {keyThemes.length > 0 ? (
                keyThemes.map((theme, i) => (
                  <span key={i} className="chip-cyan px-2.5 py-1 rounded-lg text-xs font-semibold">
                    #{theme}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500 italic">No strong topics detected yet.</span>
              )}
            </div>
          </div>

          {/* Suggested Hashtags */}
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">🚀 High-Growth Suggested Hashtags</p>
            <div className="flex flex-wrap gap-2">
              {suggestedHashtags.map((tag, i) => (
                <button
                  key={i}
                  onClick={() => onAddHashtag(tag)}
                  className="chip-purple px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 group hover:scale-105"
                >
                  <span>{tag}</span>
                  <span className="text-purple-300 opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all text-base leading-none">+</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-3">Click any tag to append it to your post content.</p>
          </div>
        </div>
      </div>

      {/* ── SUGGESTIONS ── */}
      <div className="glass-panel rounded-2xl border border-white/6 p-6 neon-border-hover card-hover">
        <div className="flex items-center justify-between mb-5">
          <h4 className="text-base font-bold text-slate-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-white" />
            </div>
            Optimization Recommendations
            <span className="ml-1 px-2 py-0.5 rounded-full chip-pink text-[11px] font-black">{suggestions.length}</span>
          </h4>
        </div>

        {suggestions.length === 0 ? (
          <div className="p-5 rounded-2xl bg-lime-400/5 border border-lime-400/20 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-lime-400/10 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-lime-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-lime-400 mb-1">🌟 Outstanding Post! Fully Optimized!</p>
              <p className="text-xs text-slate-400 leading-relaxed">Your hook, length, spacing, CTA, and hashtag structure are all optimized for maximum engagement.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {suggestions.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-2xl border transition-all duration-300 card-hover ${
                  item.type === 'critical'
                    ? 'border-rose-500/20 bg-rose-500/4'
                    : item.type === 'warning'
                    ? 'border-amber-500/20 bg-amber-500/4'
                    : 'border-indigo-500/20 bg-indigo-500/4'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    item.type === 'critical' ? 'bg-rose-500/15' : item.type === 'warning' ? 'bg-amber-500/15' : 'bg-indigo-500/15'
                  }`}>
                    {item.type === 'critical' ? (
                      <Flame className="w-4 h-4 text-rose-400" />
                    ) : item.type === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Info className="w-4 h-4 text-indigo-400" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h5 className="text-xs font-bold text-slate-200">{item.title}</h5>
                      <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded-md ${
                        item.type === 'critical' ? 'chip-pink' : item.type === 'warning' ? 'bg-amber-500/10 border border-amber-500/25 text-amber-300' : 'chip-cyan'
                      }`}>
                        {item.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.description}</p>
                    {item.actionableExample && (
                      <div className="mt-2 p-2.5 rounded-xl text-[11px] font-mono"
                        style={{ background: 'rgba(5, 8, 16, 0.6)', border: '1px solid rgba(255,255,255,0.05)', color: '#c4b5fd' }}>
                        {item.actionableExample}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
