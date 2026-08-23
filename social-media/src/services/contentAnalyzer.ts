export interface ImprovementSuggestion {
  category: 'Hook' | 'Format' | 'Call to Action' | 'Hashtags' | 'Tone';
  type: 'critical' | 'warning' | 'tip' | 'success';
  title: string;
  description: string;
  actionableExample?: string;
}

export interface PlatformFit {
  platform: 'LinkedIn' | 'Twitter' | 'Instagram' | 'Facebook';
  score: number; // 0-100
  status: 'Ideal' | 'Good' | 'Needs Adjustment' | 'Too Long';
  charCount: number;
  maxChars: number;
  recommendation: string;
}

export interface AnalysisReport {
  engagementScore: number; // 0-100
  hookRating: 'Strong' | 'Moderate' | 'Weak';
  hookFeedback: string;
  sentiment: 'Positive' | 'Neutral' | 'Urgent' | 'Informative';
  toneBreakdown: {
    professional: number;
    conversational: number;
    promotional: number;
    educational: number;
  };
  metrics: {
    wordCount: number;
    charCount: number;
    sentenceCount: number;
    avgWordLength: number;
    readabilityGrade: string;
    readingTimeSec: number;
    emojiCount: number;
    hashtagCount: number;
    questionCount: number;
  };
  platformFits: PlatformFit[];
  suggestions: ImprovementSuggestion[];
  extractedHashtags: string[];
  suggestedHashtags: string[];
  keyThemes: string[];
}

export function analyzeSocialContent(text: string): AnalysisReport {
  const cleanText = text.trim();
  if (!cleanText) {
    return createEmptyReport();
  }

  // Basic stats
  const words = cleanText.split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const charCount = cleanText.length;
  const sentences = cleanText.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const sentenceCount = sentences.length || 1;
  const questionCount = (cleanText.match(/\?/g) || []).length;
  const emojiMatches = cleanText.match(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]/gu) || [];
  const emojiCount = emojiMatches.length;

  // Extract existing hashtags
  const extractedHashtags = (cleanText.match(/#[\w\u0590-\u05ff]+/g) || []);
  const hashtagCount = extractedHashtags.length;

  const avgWordLength = wordCount > 0 ? Number((cleanText.replace(/\s+/g, '').length / wordCount).toFixed(1)) : 0;
  
  // Simple Flesch Reading Ease Grade
  const syllables = words.reduce((acc, word) => acc + countSyllables(word), 0);
  const fleschScore = 206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (syllables / Math.max(wordCount, 1));
  let readabilityGrade = 'Easy';
  if (fleschScore < 50) readabilityGrade = 'Advanced';
  else if (fleschScore < 70) readabilityGrade = 'Moderate';

  const readingTimeSec = Math.ceil(wordCount / 3.3); // ~200 wpm

  // Hook Analysis (First line / sentence)
  const firstLine = sentences[0] || '';
  let hookRating: 'Strong' | 'Moderate' | 'Weak' = 'Moderate';
  let hookFeedback = '';

  const hookIsShort = firstLine.split(/\s+/).length <= 12;
  const hookHasQuestion = firstLine.includes('?');
  const hookHasNumber = /\d+/.test(firstLine);
  const hookHasPowerWords = /(how|why|secret|stop|stop doing|never|best|top|boost|growth|discovered|mistake|failed|framework|guide|system)/i.test(firstLine);

  if ((hookHasQuestion || hookHasPowerWords || hookHasNumber) && hookIsShort) {
    hookRating = 'Strong';
    hookFeedback = 'Great attention-grabbing opener! Concise and spark curiosity.';
  } else if (firstLine.length > 100) {
    hookRating = 'Weak';
    hookFeedback = 'The first line is too long. Readers scroll fast—make your hook shorter and punchier.';
  } else {
    hookRating = 'Moderate';
    hookFeedback = 'Solid start. Consider adding a number, power word, or intriguing question in line 1.';
  }

  // Tone detection heuristics
  const textLower = cleanText.toLowerCase();
  
  const promoKeywords = ['buy', 'click', 'link', 'offer', 'sale', 'limited', 'discount', 'checkout', 'free trial', 'join now', 'sign up'];
  const promoScore = countMatches(textLower, promoKeywords);

  const eduKeywords = ['how to', 'tip', 'learn', 'guide', 'step', 'strategy', 'framework', 'lesson', 'insight', 'because', 'research'];
  const eduScore = countMatches(textLower, eduKeywords);

  const profKeywords = ['industry', 'strategy', 'leadership', 'analytics', 'growth', 'metrics', 'client', 'revenue', 'business', 'enterprise'];
  const profScore = countMatches(textLower, profKeywords);

  const convKeywords = ['you', 'i', 'we', 'think', 'feel', 'love', 'honest', 'story', 'remember', 'what if', 'guess what', 'haha'];
  const convScore = countMatches(textLower, convKeywords);

  const totalTonePoints = (promoScore + eduScore + profScore + convScore) || 1;
  const toneBreakdown = {
    professional: Math.min(100, Math.round((profScore / totalTonePoints) * 100) || 30),
    conversational: Math.min(100, Math.round((convScore / totalTonePoints) * 100) || 40),
    promotional: Math.min(100, Math.round((promoScore / totalTonePoints) * 100) || 15),
    educational: Math.min(100, Math.round((eduScore / totalTonePoints) * 100) || 15),
  };

  // Sentiment
  let sentiment: 'Positive' | 'Neutral' | 'Urgent' | 'Informative' = 'Positive';
  if (promoScore > 2 || textLower.includes('urgent') || textLower.includes('now') || textLower.includes('don\'t miss')) {
    sentiment = 'Urgent';
  } else if (eduScore > 2) {
    sentiment = 'Informative';
  } else if (textLower.includes('problem') || textLower.includes('hard') || textLower.includes('stop')) {
    sentiment = 'Neutral';
  }

  // Calculate Overall Engagement Score (0-100)
  let score = 50; // base score

  // Hook bonus
  if (hookRating === 'Strong') score += 15;
  else if (hookRating === 'Moderate') score += 8;

  // Formatting & Readability
  if (cleanText.includes('\n\n')) score += 10; // spacing bonus
  if (wordCount >= 30 && wordCount <= 250) score += 10; // optimal post length
  if (emojiCount >= 1 && emojiCount <= 5) score += 5; // emoji touch
  if (questionCount >= 1) score += 5; // asking question boosts comments
  if (hashtagCount >= 2 && hashtagCount <= 5) score += 5; // good hashtag ratio
  if (promoScore > 4) score -= 10; // overly promotional penalties

  score = Math.min(98, Math.max(25, score));

  // Platform Suitability
  const platformFits: PlatformFit[] = [
    {
      platform: 'LinkedIn',
      charCount,
      maxChars: 3000,
      score: wordCount >= 50 && wordCount <= 300 ? 95 : 75,
      status: charCount > 3000 ? 'Too Long' : (wordCount >= 40 ? 'Ideal' : 'Good'),
      recommendation: 'LinkedIn rewards structured stories with double line-breaks and clear takeaways.'
    },
    {
      platform: 'Twitter',
      charCount,
      maxChars: 280,
      score: charCount <= 280 ? 90 : 40,
      status: charCount <= 280 ? 'Ideal' : 'Too Long',
      recommendation: charCount > 280 ? 'Exceeds 280 character limit. Consider breaking into a Twitter Thread.' : 'Fits single tweet perfectly.'
    },
    {
      platform: 'Instagram',
      charCount,
      maxChars: 2200,
      score: emojiCount >= 2 && hashtagCount >= 3 ? 90 : 70,
      status: charCount <= 2200 ? 'Good' : 'Too Long',
      recommendation: 'Add visual spacing, line breaks, and 3-5 relevant hashtags at the bottom.'
    },
    {
      platform: 'Facebook',
      charCount,
      maxChars: 6000,
      score: 80,
      status: 'Good',
      recommendation: 'Conversational posts with a clear media attachment perform best on Facebook.'
    }
  ];

  // Suggestions Generator
  const suggestions: ImprovementSuggestion[] = [];

  if (hookRating !== 'Strong') {
    suggestions.push({
      category: 'Hook',
      type: 'critical',
      title: 'Make your first 2 lines irresistible',
      description: 'The first sentence is truncated in social feeds before users click "See more". Use a bold claim, metric, or question.',
      actionableExample: '💡 Example: "I spent 30 days analyzing 500 LinkedIn posts. Here are the 3 patterns that drove 80% of engagement:"'
    });
  }

  if (!cleanText.includes('\n\n')) {
    suggestions.push({
      category: 'Format',
      type: 'warning',
      title: 'Break text into short readable paragraphs',
      description: 'Wall of text reduces mobile readability. Use 1-2 sentence paragraphs with empty space between them.',
    });
  }

  if (questionCount === 0) {
    suggestions.push({
      category: 'Call to Action',
      type: 'tip',
      title: 'End with an engaging question to prompt replies',
      description: 'Algorithms heavily favor posts with high comment counts. Ask your audience for their opinion.',
      actionableExample: '💬 CTA Example: "Which strategy has worked best for your team? Let me know in the comments below!"'
    });
  }

  if (hashtagCount === 0) {
    suggestions.push({
      category: 'Hashtags',
      type: 'tip',
      title: 'Add 3-5 targeted hashtags',
      description: 'Hashtags help algorithms discover your topic and index your post for search.',
    });
  } else if (hashtagCount > 7) {
    suggestions.push({
      category: 'Hashtags',
      type: 'warning',
      title: 'Reduce hashtag clutter',
      description: 'Over 7 hashtags looks spammy and can lower reach on platforms like LinkedIn & Twitter.',
    });
  }

  if (emojiCount === 0) {
    suggestions.push({
      category: 'Format',
      type: 'tip',
      title: 'Add strategic emojis as visual bullet points',
      description: 'Emojis improve scannability when used as bullet icons (e.g. 🚀, 📌, 👉, ✅).',
    });
  }

  // Key Themes & Suggested Hashtags
  const keyThemes = extractKeyThemes(cleanText);
  const suggestedHashtags = generateHashtagSuggestions(keyThemes);

  return {
    engagementScore: score,
    hookRating,
    hookFeedback,
    sentiment,
    toneBreakdown,
    metrics: {
      wordCount,
      charCount,
      sentenceCount,
      avgWordLength,
      readabilityGrade,
      readingTimeSec,
      emojiCount,
      hashtagCount,
      questionCount,
    },
    platformFits,
    suggestions,
    extractedHashtags,
    suggestedHashtags,
    keyThemes,
  };
}

function countSyllables(word: string): number {
  word = word.toLowerCase();
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const syllables = word.match(/[aeiouy]{1,2}/g);
  return syllables ? syllables.length : 1;
}

function countMatches(text: string, keywords: string[]): number {
  let count = 0;
  keywords.forEach(kw => {
    if (text.includes(kw)) count++;
  });
  return count;
}

function extractKeyThemes(text: string): string[] {
  const commonWords = new Set(['the', 'and', 'to', 'of', 'a', 'in', 'for', 'is', 'on', 'that', 'by', 'this', 'with', 'i', 'you', 'it', 'not', 'or', 'be', 'are', 'from', 'at', 'as', 'your', 'all', 'have', 'new', 'more', 'an', 'was', 'we', 'will', 'can']);
  const words = text.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
  const freqMap: Record<string, number> = {};

  words.forEach(w => {
    if (!commonWords.has(w)) {
      freqMap[w] = (freqMap[w] || 0) + 1;
    }
  });

  return Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([w]) => w.charAt(0).toUpperCase() + w.slice(1));
}

function generateHashtagSuggestions(themes: string[]): string[] {
  const defaults = ['SocialMediaStrategy', 'ContentCreator', 'DigitalMarketing', 'GrowthHacking', 'TechTrends'];
  const generated = themes.map(t => `#${t.replace(/\s+/g, '')}`);
  
  const combined = [...generated, ...defaults.map(d => `#${d}`)];
  return Array.from(new Set(combined)).slice(0, 6);
}

function createEmptyReport(): AnalysisReport {
  return {
    engagementScore: 0,
    hookRating: 'Weak',
    hookFeedback: 'No content to evaluate.',
    sentiment: 'Neutral',
    toneBreakdown: { professional: 25, conversational: 25, promotional: 25, educational: 25 },
    metrics: {
      wordCount: 0,
      charCount: 0,
      sentenceCount: 0,
      avgWordLength: 0,
      readabilityGrade: 'N/A',
      readingTimeSec: 0,
      emojiCount: 0,
      hashtagCount: 0,
      questionCount: 0,
    },
    platformFits: [],
    suggestions: [],
    extractedHashtags: [],
    suggestedHashtags: [],
    keyThemes: [],
  };
}
