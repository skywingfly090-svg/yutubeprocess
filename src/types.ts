export interface Mascot {
  id: string;
  name: string;
  role: string;
  description: string;
  avatarUrl: string;
  themeColor: string;
  bgGradient: string;
  greeting: string;
  catchphrase: string;
}

export interface VideoMetadata {
  url: string;
  videoId: string;
  title: string;
  authorName: string;
  thumbnailUrl: string;
}

export interface TopKeyword {
  rank: number;
  keyword: string;
  englishTerm?: string;
  weight: number; // 1-100
  category: string;
  summary: string;
  example: string;
  iconName: string;
  badgeColor: string;
}

export interface TopicDistribution {
  name: string;
  value: number;
  color: string;
}

export interface CompetencyScore {
  subject: string;
  score: number;
  fullMark: number;
}

export interface DashboardMetrics {
  importanceScore: number; // 0-100
  difficultyLevel: string; // e.g. "초등 4학년 맞춤 (쉬움)"
  estimatedStudyTime: string; // e.g. "12분"
  keyInsightSummary: string;
  topicDistribution: TopicDistribution[];
  competencyScores: CompetencyScore[];
  sentimentScore: number; // 0-100 (긍정도/흥미도)
}

export interface KeyPoint {
  id: string;
  title: string;
  summary: string;
  details: string;
  funFact: string;
  iconName: string; // Lucide icon name
  badgeText?: string;
}

export interface FlowStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface StatBadge {
  value: string;
  label: string;
  subtext: string;
  color: string;
}

export interface GlossaryItem {
  term: string;
  simpleDefinition: string;
  example: string;
}

export interface InfographicData {
  mainHeadline: string;
  subHeadline: string;
  mascotTip: string;
  top5Keywords: TopKeyword[];
  keyPoints: KeyPoint[];
  flowChart: FlowStep[];
  statBadges: StatBadge[];
  glossary: GlossaryItem[];
  takeawayMessage: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface PPTSlide {
  id: string;
  slideNumber: number;
  slideType: 'cover' | 'hook' | 'concept' | 'diagram' | 'quiz' | 'summary';
  title: string;
  subtitle?: string;
  bulletPoints: string[];
  mascotDialogue: string;
  speakerNotes: string;
  visualKeyword: string;
  illustrationIdea: string;
  bgTheme: 'sky' | 'amber' | 'emerald' | 'purple' | 'indigo' | 'rose';
  quiz?: QuizQuestion;
}

export interface PPTData {
  presentationTitle: string;
  presentationSubtitle: string;
  slides: PPTSlide[];
}

export interface SummaryResponse {
  videoInfo: VideoMetadata;
  top5Keywords: TopKeyword[];
  dashboardMetrics: DashboardMetrics;
  infographic: InfographicData;
  ppt: PPTData;
  quizzes: QuizQuestion[];
  generatedAt: string;
}

export type ViewTab = 'dashboard' | 'infographic' | 'ppt' | 'quiz';

