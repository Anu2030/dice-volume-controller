import React from 'react';
import { Sparkles, FileText, Image as ImageIcon, Check, Zap } from 'lucide-react';

export interface SampleItem {
  id: string;
  type: 'pdf' | 'ocr' | 'text';
  title: string;
  subtitle: string;
  tag: string;
  tagColor: string;
  emoji: string;
  content: string;
}

export const SAMPLE_DATA: SampleItem[] = [
  {
    id: 'sample-1',
    type: 'pdf',
    title: 'LinkedIn Growth Guide',
    subtitle: 'Tech Career & Viral Post Insights',
    tag: 'PDF Sample',
    tagColor: 'chip-pink',
    emoji: '📄',
    content: `🚀 How I scaled our SaaS product to 50k MRR in 6 months (Without paid ads)

Most founders make the mistake of focusing on features before distribution. Here is the exact 4-step framework we used:

1. Build in Public: Share honest weekly updates on LinkedIn and Twitter.
2. Direct Outreach: DM 10 ideal customers every single morning with personalized feedback.
3. Micro-Communities: Engage daily in niche Slack & Discord groups.
4. Frictionless Onboarding: Cut sign-up steps from 6 down to 2.

What distribution channel has driven the most growth for your business? Let's discuss in the comments below! 👇

#SaaS #GrowthHacking #StartupTips #ProductStrategy`
  },
  {
    id: 'sample-2',
    type: 'ocr',
    title: 'Scanned Post (OCR Image)',
    subtitle: 'Extract text from scanned graphics',
    tag: 'OCR Sample',
    tagColor: 'chip-purple',
    emoji: '🖼️',
    content: `Stop making this huge AI mistake in 2026! ❌

If you are using AI tools just as a search engine, you are missing 90% of their power.

Here is how top 1% engineers use AI:
• Code Refactoring & Architecture Review
• Automated Test Case Generation
• Document Summarization & Data Analysis
• Rapid Prototyping in < 10 Minutes

Are you using AI as a tool or as an assistant?

#ArtificialIntelligence #SoftwareEngineering #Productivity #TechNews`
  },
  {
    id: 'sample-3',
    type: 'text',
    title: 'Product Launch Post',
    subtitle: 'Promotional marketing copy evaluation',
    tag: 'Promo Post',
    tagColor: 'chip-lime',
    emoji: '🎉',
    content: `Exciting News! 🎉 We just launched Social Pulse AI v2.0!

Get 50% OFF our yearly subscription for the next 48 hours only! 

Features include:
- Instant PDF Parsing & Image OCR
- Real-time Engagement Scoring
- AI Hashtag Recommendations

Click the link in bio to claim your discount now! 

#ProductLaunch #Discount #Deal #AI #Marketing`
  }
];

interface SampleSelectorProps {
  onSelectSample: (sample: SampleItem) => void;
  selectedId: string | null;
}

export const SampleSelector: React.FC<SampleSelectorProps> = ({ onSelectSample, selectedId }) => {
  return (
    <div className="w-full animate-slide-up-delay-1">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
          <Zap className="w-3.5 h-3.5 text-yellow-400" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Quick Demo Samples</span>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-purple-500/30 to-transparent" />
        <span className="text-[11px] text-slate-500">Click any card to instantly load sample data</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SAMPLE_DATA.map((sample, index) => {
          const isSelected = selectedId === sample.id;
          return (
            <button
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className={`text-left p-4 rounded-2xl border transition-all duration-300 flex flex-col gap-3 card-hover group relative overflow-hidden ${
                isSelected
                  ? 'border-purple-500/50 bg-purple-500/8 glow-purple'
                  : 'border-white/6 glass-card neon-border-hover'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient accent top bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 transition-all duration-300 ${
                isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
              }`}
                style={{
                  background: sample.type === 'pdf'
                    ? 'linear-gradient(90deg, #ec4899, #f97316)'
                    : sample.type === 'ocr'
                    ? 'linear-gradient(90deg, #a855f7, #06b6d4)'
                    : 'linear-gradient(90deg, #84cc16, #06b6d4)',
                }}
              />

              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`text-2xl float-anim`} style={{ animationDelay: `${index * 0.5}s` }}>
                    {sample.emoji}
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg ${sample.tagColor}`}>
                    {sample.tag}
                  </span>
                </div>

                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                  isSelected
                    ? 'border-purple-400 bg-purple-500'
                    : 'border-white/20 group-hover:border-purple-500/50'
                }`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
              </div>

              {/* Content */}
              <div>
                <h4 className="text-sm font-bold text-slate-200 mb-1 group-hover:gradient-text transition-all">{sample.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{sample.subtitle}</p>
              </div>

              {/* Preview text */}
              <div className="pt-2 border-t border-white/5">
                <p className="text-[11px] text-slate-500 truncate leading-relaxed">
                  {sample.content.substring(0, 55)}...
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
