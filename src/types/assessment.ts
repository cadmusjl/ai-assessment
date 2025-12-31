// Assessment Types

export enum AssessmentCategory {
  DATA_INFRASTRUCTURE = 'DATA_INFRASTRUCTURE',
  TECHNOLOGY_TOOLS = 'TECHNOLOGY_TOOLS',
  WORKFORCE_SKILLS = 'WORKFORCE_SKILLS',
  LEADERSHIP_STRATEGY = 'LEADERSHIP_STRATEGY',
  COMPLIANCE_SECURITY = 'COMPLIANCE_SECURITY',
  PROCESS_AUTOMATION = 'PROCESS_AUTOMATION',
  AI_USE_CASES = 'AI_USE_CASES',
  AI_GOVERNANCE_ETHICS = 'AI_GOVERNANCE_ETHICS',
  CHANGE_MANAGEMENT = 'CHANGE_MANAGEMENT',
  VENDOR_ECOSYSTEM = 'VENDOR_ECOSYSTEM',
}

export enum MaturityLevel {
  FOUNDATIONAL = 'foundational',
  DEVELOPING = 'developing',
  ESTABLISHED = 'established',
  ADVANCED = 'advanced',
}

export interface Question {
  id: string;
  number: number;
  category: AssessmentCategory;
  categoryLabel: string;
  text: string;
  helpText?: string;
  options: QuestionOption[];
}

export interface QuestionOption {
  label: string;
  value: number; // 1-4 points
  description: string;
}

export interface AssessmentResponse {
  questionId: string;
  questionNumber: number;
  category: AssessmentCategory;
  score: number;
}

export interface CategoryScore {
  category: AssessmentCategory;
  categoryLabel: string;
  rawScore: number;
  maxScore: number;
  normalizedScore: number; // 0-100
  questionsAnswered: number;
}

export interface ScoringResult {
  rawScore: number;
  maxScore: number;
  normalizedScore: number;
  weightedScore: number;
  maturityLevel: MaturityLevel;
  maturityLabel: string;
  maturityDescription: string;
  categoryScores: CategoryScore[];
  weakAreas: WeakArea[];
}

export interface WeakArea {
  questionId: string;
  questionNumber: number;
  category: AssessmentCategory;
  score: number;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  timeframe: 'immediate' | 'short-term' | 'medium-term' | 'long-term';
  category: AssessmentCategory;
  actionItems: string[];
  govConContext?: string;
}

export interface Lead {
  id: string;
  email: string;
  firstName?: string;
  companyName?: string;
  companySize?: string;
  status: string;
  createdAt: string;
}

export interface Assessment {
  id: string;
  leadId: string;
  status: 'in_progress' | 'completed' | 'paid';
  currentQuestion: number;
  responses: Record<string, number>;
  totalScore?: number;
  weightedScore?: number;
  maturityLevel?: MaturityLevel;
  categoryScores?: Record<string, CategoryScore>;
  startedAt: string;
  completedAt?: string;
  paidAt?: string;
}

export interface AssessmentReport {
  scoring: ScoringResult;
  recommendations: Recommendation[];
  topPriorities: Recommendation[];
  quickWins: Recommendation[];
  executiveSummary: string;
  strengthsAnalysis: string;
  gapsAnalysis: string;
}
