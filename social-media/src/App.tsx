import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { SampleSelector, SAMPLE_DATA, SampleItem } from './components/SampleSelector';
import { TextExtractorView } from './components/TextExtractorView';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { SocialPreview } from './components/SocialPreview';
import { extractTextFromPDF } from './services/pdfExtractor';
import { extractTextFromImage } from './services/ocrExtractor';
import { analyzeSocialContent, AnalysisReport } from './services/contentAnalyzer';
import { BookOpen, Sparkles, Code2, FileText, Cpu, Zap, BarChart3, Eye } from 'lucide-react';

export const App: React.FC = () => {
  const [activeFile, setActiveFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [sourceType, setSourceType] = useState<'pdf' | 'ocr' | 'sample' | 'manual'>('sample');
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>('sample-1');
  const [ocrConfidence, setOcrConfidence] = useState<number | undefined>(undefined);
  const [pdfPageCount, setPdfPageCount] = useState<number | undefined>(undefined);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingProgress, setProcessingProgress] = useState<number>(0);
  const [processingStatus, setProcessingStatus] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<AnalysisReport>(() => analyzeSocialContent(''));
  const [showDocsModal, setShowDocsModal] = useState<boolean>(false);

  useEffect(() => {
    const initialSample = SAMPLE_DATA[0];
    setExtractedText(initialSample.content);
    setSourceType('sample');
    setReport(analyzeSocialContent(initialSample.content));
  }, []);

  const handleTextChange = (newText: string) => {
    setExtractedText(newText);
    setReport(analyzeSocialContent(newText));
  };

  const handleFileSelected = async (file: File) => {
    setActiveFile(file);
    setSelectedSampleId(null);
    setError(null);
    setIsProcessing(true);
    setProcessingProgress(10);
    setProcessingStatus('Reading document file...');
    const isPdf = file.type === 'application/pdf' || file.name.endsWith('.pdf');
    try {
      if (isPdf) {
        setSourceType('pdf');
        const pdfResult = await extractTextFromPDF(file, (progress, page, total) => {
          setProcessingProgress(progress);
          setProcessingStatus(`Parsing PDF Page ${page} of ${total}...`);
        });
        setExtractedText(pdfResult.text);
        setPdfPageCount(pdfResult.pageCount);
        setReport(analyzeSocialContent(pdfResult.text));
      } else {
        setSourceType('ocr');
        const ocrResult = await extractTextFromImage(file, (status, progress) => {
          setProcessingProgress(progress);
          setProcessingStatus(status);
        });
        setExtractedText(ocrResult.text);
        setOcrConfidence(ocrResult.confidence);
        setReport(analyzeSocialContent(ocrResult.text));
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to extract text from document.');
    } finally {
      setIsProcessing(false);
      setProcessingProgress(100);
    }
  };

  const handleSampleSelected = (sample: SampleItem) => {
    setActiveFile(null);
    setSelectedSampleId(sample.id);
    setExtractedText(sample.content);
    setSourceType(sample.type === 'pdf' ? 'pdf' : sample.type === 'ocr' ? 'ocr' : 'sample');
    setError(null);
    setReport(analyzeSocialContent(sample.content));
  };

  const handleAddHashtag = (tag: string) => {
    if (!extractedText.includes(tag)) {
      const updated = `${extractedText.trim()}\n\n${tag}`;
      handleTextChange(updated);
    }
  };

  const handleClear = () => {
    setActiveFile(null);
    setSelectedSampleId(null);
    setExtractedText('');
    setReport(analyzeSocialContent(''));
    setError(null);
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col" style={{ background: 'linear-gradient(160deg, #0d0520 0%, #120835 40%, #0a1a3a 70%, #0d0520 100%)' }}>
      {/* Animated floating background orbs */}
      <div className="bg-mesh" />
      <div className="bg-orb-3" />
      <div className="bg-orb-4" />
      <div className="bg-orb-5" />

      {/* Header */}
      <Header />

      {/* Main */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── HERO BANNER ── */}
        <div className="relative rounded-3xl overflow-hidden animate-slide-up">
          {/* Background layers */}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(5,8,16,0.95) 40%, rgba(6,182,212,0.10) 100%)' }} />
          <div className="absolute inset-0 grid-pattern opacity-40" />

          {/* Glowing blobs */}
          <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div className="absolute -bottom-10 right-10 w-48 h-48 rounded-full opacity-15 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)', filter: 'blur(30px)' }} />

          {/* Border gradient */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ border: '1px solid', borderImageSlice: 1, borderImageSource: 'linear-gradient(135deg, rgba(168,85,247,0.4), rgba(6,182,212,0.3), rgba(168,85,247,0.1))' }} />

          {/* Content */}
          <div className="relative z-10 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center gap-8 justify-between">
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-bold"
                style={{ background: 'rgba(168, 85, 247, 0.12)', border: '1px solid rgba(168, 85, 247, 0.25)', color: '#d8b4fe' }}>
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                Technical Assessment — Full Stack Demo Solution
              </div>

              {/* Title with animated gradient */}
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.1] mb-4">
                <span className="gradient-text-animated">Social Media</span>
                <br />
                <span className="text-white">Content Analyzer</span>
              </h2>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 max-w-lg">
                Upload <span className="text-pink-400 font-semibold">PDF documents</span> or <span className="text-cyan-400 font-semibold">scanned images</span> — extract text via AI-powered OCR, calculate viral engagement scores, and optimize your posts for maximum reach.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowDocsModal(true)}
                  className="btn-gradient px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-lg shadow-purple-600/30 flex items-center gap-2 transition-all hover:scale-105"
                >
                  <span><BookOpen className="w-4 h-4 inline mr-1.5" />Technical Write-Up</span>
                </button>
                <button
                  onClick={() => document.getElementById('analysis-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 hover:scale-105"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', color: '#e2e8f0' }}
                >
                  <Eye className="w-4 h-4" /> See Analysis Live
                </button>
              </div>
            </div>

            {/* Right side: Feature grid */}
            <div className="hidden lg:grid grid-cols-2 gap-3 shrink-0 w-72">
              {[
                { icon: FileText, label: 'PDF Text Parser', desc: 'pdfjs-dist', color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
                { icon: Cpu, label: 'Tesseract OCR', desc: 'Client-side AI', color: '#a855f7', bg: 'rgba(168,85,247,0.1)' },
                { icon: Zap, label: 'AI Scoring', desc: '0–100 Score', color: '#84cc16', bg: 'rgba(132,204,22,0.1)' },
                { icon: BarChart3, label: 'Feed Simulator', desc: 'LinkedIn • X • IG', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
              ].map(({ icon: Icon, label, desc, color, bg }) => (
                <div key={label} className="p-3.5 rounded-2xl card-hover cursor-default"
                  style={{ background: bg, border: `1px solid ${color}25` }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-2"
                    style={{ background: `${color}20` }}>
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <p className="text-xs font-bold text-slate-200">{label}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── UPLOAD + SAMPLES ── */}
        <section className="space-y-6">
          <FileUpload
            onFileSelected={handleFileSelected}
            isProcessing={isProcessing}
            processingProgress={processingProgress}
            processingStatus={processingStatus}
            activeFile={activeFile}
            error={error}
            onClear={handleClear}
          />

          {!activeFile && (
            <SampleSelector
              onSelectSample={handleSampleSelected}
              selectedId={selectedSampleId}
            />
          )}
        </section>

        {/* ── TEXT EXTRACTOR ── */}
        <section>
          <TextExtractorView
            extractedText={extractedText}
            onTextChange={handleTextChange}
            sourceType={sourceType}
            confidence={ocrConfidence}
            pageCount={pdfPageCount}
          />
        </section>

        {/* Section label */}
        <div className="flex items-center gap-4" id="analysis-section">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-400" />
            <div className="w-2 h-2 rounded-full bg-pink-400" />
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-purple-500/40 via-pink-500/20 to-transparent" />
          <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">AI Analysis Engine</span>
          <div className="h-px flex-1 bg-gradient-to-l from-cyan-500/40 via-purple-500/20 to-transparent" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
            <div className="w-2 h-2 rounded-full bg-pink-400" />
            <div className="w-2 h-2 rounded-full bg-purple-400" />
          </div>
        </div>

        {/* ── DASHBOARD ── */}
        <section>
          <AnalysisDashboard
            report={report}
            onAddHashtag={handleAddHashtag}
          />
        </section>

        {/* ── SOCIAL PREVIEW ── */}
        <section>
          <SocialPreview
            content={extractedText}
            report={report}
          />
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 border-t py-8 mt-12"
        style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(5, 8, 16, 0.8)' }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold gradient-text">Social Pulse AI</p>
              <p className="text-[11px] text-slate-500">Built with React, TypeScript, PDF.js & Tesseract OCR</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="chip-purple px-3 py-1 rounded-full text-[11px]">React 18</span>
            <span className="chip-cyan px-3 py-1 rounded-full text-[11px]">TypeScript</span>
            <span className="chip-pink px-3 py-1 rounded-full text-[11px]">Tesseract.js</span>
            <span className="chip-lime px-3 py-1 rounded-full text-[11px]">PDF.js</span>
          </div>
          <p className="text-xs text-slate-600">© 2026 Technical Assessment Deliverable</p>
        </div>
      </footer>

      {/* ── DOCS MODAL ── */}
      {showDocsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)' }}>
          <div className="rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-slide-up"
            style={{ background: 'linear-gradient(160deg, #0d0a1f, #0a1828)', border: '1px solid rgba(168,85,247,0.25)', boxShadow: '0 0 60px rgba(168,85,247,0.2)' }}>
            {/* Modal header */}
            <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center">
                  <Code2 className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-black gradient-text">Technical Approach Write-Up</h3>
                  <p className="text-[11px] text-slate-500">≈ 200 Words • Assessment Deliverable</p>
                </div>
              </div>
              <button onClick={() => setShowDocsModal(false)}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-all"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4 text-sm text-slate-300 leading-relaxed">
              <p className="p-3.5 rounded-xl" style={{ background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)' }}>
                <strong className="gradient-text">Architecture & Approach:</strong>{' '}
                This application provides a modern, fully client-side solution for parsing social media post documents (PDFs and image scans) and calculating engagement optimization metrics without external server latency or privacy risks.
              </p>
              <p>
                <strong className="text-pink-400">1. Text Extraction Strategy:</strong> For structured PDF documents, we leverage{' '}
                <code className="px-1.5 py-0.5 rounded text-[11px]" style={{ background: 'rgba(255,255,255,0.08)', color: '#f9a8d4' }}>pdfjs-dist</code>{' '}
                to parse text layers while preserving natural sentence flow and page divisions. For image formats and scanned documents, we utilize{' '}
                <code className="px-1.5 py-0.5 rounded text-[11px]" style={{ background: 'rgba(255,255,255,0.08)', color: '#c4b5fd' }}>Tesseract.js</code>{' '}
                Web Workers to execute client-side OCR with real-time recognition status and confidence indicators.
              </p>
              <p>
                <strong className="text-cyan-400">2. Content Analysis Engine:</strong> Extracted copy is processed through a heuristic rule engine that evaluates hook strength (first-line impact, length, curiosity drivers), tone distribution (professional, conversational, promotional, educational), and readability grade. The algorithm scores engagement from 0–100, highlights platform-specific constraints (LinkedIn, Twitter/X, Instagram), and suggests actionable improvements alongside automated hashtag generation.
              </p>
              <p>
                <strong className="text-lime-400">3. User Experience:</strong> Built with React, Vite, and TailwindCSS, the UI incorporates live feed previews, real-time interactive text editing, error boundaries, and zero-configuration demo samples for seamless candidate evaluation.
              </p>
            </div>

            <div className="p-6 pt-2 border-t flex justify-end" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <button onClick={() => setShowDocsModal(false)}
                className="btn-gradient px-6 py-2.5 rounded-xl text-white text-sm font-bold shadow-lg transition-all hover:scale-105">
                <span>Close ✕</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
