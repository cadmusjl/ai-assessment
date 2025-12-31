import {
  AssessmentCategory,
  AssessmentResponse,
  CategoryScore,
  MaturityLevel,
  ScoringResult,
  WeakArea,
  Recommendation,
  AssessmentReport,
} from '@/types/assessment';
import { CATEGORY_LABELS, questions } from './questions';

const MIN_SCORE = 1;
const MAX_SCORE = 4;

const MATURITY_THRESHOLDS = {
  [MaturityLevel.FOUNDATIONAL]: { min: 0, max: 34 },
  [MaturityLevel.DEVELOPING]: { min: 35, max: 54 },
  [MaturityLevel.ESTABLISHED]: { min: 55, max: 74 },
  [MaturityLevel.ADVANCED]: { min: 75, max: 100 },
};

const MATURITY_METADATA: Record<MaturityLevel, { label: string; description: string }> = {
  [MaturityLevel.FOUNDATIONAL]: {
    label: 'Foundational',
    description: 'Your organization is in the early stages of AI readiness. Focus on building basic data and infrastructure capabilities before pursuing AI initiatives.',
  },
  [MaturityLevel.DEVELOPING]: {
    label: 'Developing',
    description: 'AI importance is recognized with capability building underway. Address key gaps to become competitive for AI contracts.',
  },
  [MaturityLevel.ESTABLISHED]: {
    label: 'Established',
    description: 'Functional AI capabilities with documented processes. Can execute AI projects with moderate complexity. Focus on differentiation and scaling.',
  },
  [MaturityLevel.ADVANCED]: {
    label: 'Advanced',
    description: 'Mature, scalable AI capabilities. Positioned for large, complex federal AI initiatives. Focus on thought leadership and expansion.',
  },
};

function normalizeScore(raw: number, min: number, max: number): number {
  if (max === min) return 0;
  const normalized = ((raw - min) / (max - min)) * 100;
  return Math.round(Math.max(0, Math.min(100, normalized)) * 10) / 10;
}

function getMaturityLevel(normalizedScore: number): MaturityLevel {
  if (normalizedScore >= 75) return MaturityLevel.ADVANCED;
  if (normalizedScore >= 55) return MaturityLevel.ESTABLISHED;
  if (normalizedScore >= 35) return MaturityLevel.DEVELOPING;
  return MaturityLevel.FOUNDATIONAL;
}

function calculateCategoryScore(
  responses: AssessmentResponse[],
  category: AssessmentCategory
): CategoryScore {
  const categoryResponses = responses.filter((r) => r.category === category);
  const questionCount = categoryResponses.length;

  if (questionCount === 0) {
    return {
      category,
      categoryLabel: CATEGORY_LABELS[category],
      rawScore: 0,
      maxScore: 0,
      normalizedScore: 0,
      questionsAnswered: 0,
    };
  }

  const rawScore = categoryResponses.reduce((sum, r) => sum + r.score, 0);
  const minPossible = questionCount * MIN_SCORE;
  const maxPossible = questionCount * MAX_SCORE;
  const normalizedScore = normalizeScore(rawScore, minPossible, maxPossible);

  return {
    category,
    categoryLabel: CATEGORY_LABELS[category],
    rawScore,
    maxScore: maxPossible,
    normalizedScore,
    questionsAnswered: questionCount,
  };
}

export function calculateScore(responses: AssessmentResponse[]): ScoringResult {
  if (!responses || responses.length === 0) {
    throw new Error('No responses provided for scoring');
  }

  // Calculate category scores
  const categories = Object.values(AssessmentCategory);
  const categoryScores = categories.map((category) =>
    calculateCategoryScore(responses, category)
  );

  // Calculate overall raw score
  const rawScore = responses.reduce((sum, r) => sum + r.score, 0);
  const minPossible = responses.length * MIN_SCORE;
  const maxPossible = responses.length * MAX_SCORE;
  const normalizedScore = normalizeScore(rawScore, minPossible, maxPossible);

  // Weighted score (all categories equal weight for now)
  const weightedScore = normalizedScore;

  // Determine maturity level
  const maturityLevel = getMaturityLevel(weightedScore);
  const maturityMeta = MATURITY_METADATA[maturityLevel];

  // Identify weak areas (scores of 1 or 2)
  const weakAreas: WeakArea[] = responses
    .filter((r) => r.score <= 2)
    .map((r) => ({
      questionId: r.questionId,
      questionNumber: r.questionNumber,
      category: r.category,
      score: r.score,
    }));

  return {
    rawScore,
    maxScore: maxPossible,
    normalizedScore,
    weightedScore,
    maturityLevel,
    maturityLabel: maturityMeta.label,
    maturityDescription: maturityMeta.description,
    categoryScores,
    weakAreas,
  };
}

export function generateRecommendations(result: ScoringResult): Recommendation[] {
  const recommendations: Recommendation[] = [];

  // Data recommendations
  const dataScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.DATA_INFRASTRUCTURE
  );
  if (dataScore && dataScore.normalizedScore < 50) {
    recommendations.push({
      id: 'data-inventory',
      title: 'Conduct Comprehensive Data Inventory',
      description:
        'Document all data sources, formats, locations, and ownership across the organization.',
      priority: 'high',
      timeframe: 'short-term',
      category: AssessmentCategory.DATA_INFRASTRUCTURE,
      actionItems: [
        'Assign data stewards for each business unit',
        'Create standardized data catalog template',
        'Inventory all databases, file shares, and cloud storage',
        'Document data lineage and dependencies',
      ],
      govConContext:
        'Federal contracts increasingly require demonstrated data governance. A documented inventory supports CMMC and FedRAMP compliance.',
    });
  }

  // Compliance recommendations
  const complianceScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.COMPLIANCE_SECURITY
  );
  if (complianceScore && complianceScore.normalizedScore < 50) {
    recommendations.push({
      id: 'ai-governance-policy',
      title: 'Develop AI Security & Compliance Framework',
      description:
        'Create comprehensive AI security and compliance framework aligned with federal requirements including CMMC, OMB M-24-10, and DoD CDAO standards.',
      priority: 'critical',
      timeframe: 'immediate',
      category: AssessmentCategory.COMPLIANCE_SECURITY,
      actionItems: [
        'Align AI practices with NIST AI Risk Management Framework (AI RMF)',
        'Develop CUI handling procedures for AI tools',
        'Create AI vendor FedRAMP verification process',
        'Implement AI output disclosure procedures per agency requirements',
        'Establish AI security monitoring and incident response procedures',
        'Document TEVV (Test, Evaluation, Verification, Validation) capabilities for DoD AI work',
      ],
      govConContext:
        'Executive Order 14110 and OMB M-24-10 mandate AI governance. CDAO requires RAI practices and TEVV for DoD AI systems. Federal RFPs increasingly require documented AI policies and compliance evidence.',
    });
  }

  // Skills recommendations
  const skillsScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.WORKFORCE_SKILLS
  );
  if (skillsScore && skillsScore.normalizedScore < 50) {
    recommendations.push({
      id: 'ai-literacy-program',
      title: 'Launch AI Literacy Program',
      description:
        'Provide foundational AI training for all staff to build organizational AI awareness.',
      priority: 'high',
      timeframe: 'short-term',
      category: AssessmentCategory.WORKFORCE_SKILLS,
      actionItems: [
        'Select or develop AI fundamentals curriculum',
        'Create role-specific AI training tracks',
        'Schedule mandatory training sessions',
        'Establish AI champions in each department',
      ],
    });
  }

  // Technology recommendations
  const techScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.TECHNOLOGY_TOOLS
  );
  if (techScore && techScore.normalizedScore < 50) {
    recommendations.push({
      id: 'cloud-foundation',
      title: 'Establish Cloud Infrastructure Foundation',
      description:
        'Deploy foundational cloud infrastructure suitable for AI workloads with appropriate security controls.',
      priority: 'high',
      timeframe: 'short-term',
      category: AssessmentCategory.TECHNOLOGY_TOOLS,
      actionItems: [
        'Select primary cloud provider (AWS GovCloud, Azure Gov)',
        'Implement landing zone with security baseline',
        'Set up identity and access management',
        'Configure network segmentation',
      ],
      govConContext:
        'AWS GovCloud and Azure Government are FedRAMP-authorized. Use these for any federal data processing.',
    });
  }

  // Strategy recommendations
  const strategyScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.LEADERSHIP_STRATEGY
  );
  if (strategyScore && strategyScore.normalizedScore < 50) {
    recommendations.push({
      id: 'ai-strategy',
      title: 'Develop AI Strategy',
      description:
        'Create formal AI strategy aligned to business objectives and federal market opportunities.',
      priority: 'medium',
      timeframe: 'short-term',
      category: AssessmentCategory.LEADERSHIP_STRATEGY,
      actionItems: [
        'Assess federal AI market opportunities',
        'Identify AI use cases for internal efficiency',
        'Define AI investment priorities',
        'Create 12-month AI roadmap',
      ],
    });
  }

  // Process recommendations
  const processScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.PROCESS_AUTOMATION
  );
  if (processScore && processScore.normalizedScore < 50) {
    recommendations.push({
      id: 'process-documentation',
      title: 'Standardize and Document Core Processes',
      description:
        'Create documented workflows for key business processes to enable future automation.',
      priority: 'medium',
      timeframe: 'medium-term',
      category: AssessmentCategory.PROCESS_AUTOMATION,
      actionItems: [
        'Map current proposal development workflow',
        'Identify manual bottlenecks and pain points',
        'Create standard operating procedures',
        'Implement proposal management software',
      ],
    });
  }

  // Use case recommendations
  const useCaseScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.AI_USE_CASES
  );
  if (useCaseScore && useCaseScore.normalizedScore < 50) {
    recommendations.push({
      id: 'ai-use-cases',
      title: 'Identify and Prioritize AI Use Cases',
      description:
        'Systematically identify AI opportunities and prioritize based on value and feasibility.',
      priority: 'medium',
      timeframe: 'short-term',
      category: AssessmentCategory.AI_USE_CASES,
      actionItems: [
        'Conduct AI opportunity workshops',
        'Create use case evaluation criteria',
        'Score and prioritize opportunities',
        'Select initial pilot project',
      ],
    });
  }

  // AI Governance & Ethics recommendations
  const ethicsScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.AI_GOVERNANCE_ETHICS
  );
  if (ethicsScore && ethicsScore.normalizedScore < 50) {
    recommendations.push({
      id: 'responsible-ai-framework',
      title: 'Establish Responsible AI Framework',
      description:
        'Develop a comprehensive responsible AI program aligned with federal requirements including OMB M-24-10 and DoD CDAO standards.',
      priority: 'critical',
      timeframe: 'immediate',
      category: AssessmentCategory.AI_GOVERNANCE_ETHICS,
      actionItems: [
        'Document AI ethics principles aligned with DoD AI Ethical Principles',
        'Create AI impact assessment template per OMB M-24-10',
        'Establish AI governance committee with cross-functional representation',
        'Implement bias testing and fairness monitoring procedures',
        'Develop AI transparency and explainability requirements',
      ],
      govConContext:
        'OMB M-24-10 requires agencies to conduct AI impact assessments. DoD CDAO mandates Responsible AI practices for all AI systems. Contractors must demonstrate RAI capabilities to compete.',
    });
  }

  // Change Management recommendations
  const changeScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.CHANGE_MANAGEMENT
  );
  if (changeScore && changeScore.normalizedScore < 50) {
    recommendations.push({
      id: 'change-management-program',
      title: 'Build Change Management Capability',
      description:
        'Develop organizational change management capacity to support AI adoption and workforce transition.',
      priority: 'medium',
      timeframe: 'medium-term',
      category: AssessmentCategory.CHANGE_MANAGEMENT,
      actionItems: [
        'Conduct AI readiness culture assessment',
        'Develop AI change communication strategy',
        'Identify and train AI change champions',
        'Create job augmentation narratives (not replacement)',
        'Establish feedback mechanisms for AI initiatives',
      ],
    });
  }

  // Vendor Ecosystem recommendations
  const vendorScore = result.categoryScores.find(
    (c) => c.category === AssessmentCategory.VENDOR_ECOSYSTEM
  );
  if (vendorScore && vendorScore.normalizedScore < 50) {
    recommendations.push({
      id: 'ai-vendor-strategy',
      title: 'Develop AI Vendor Strategy',
      description:
        'Create systematic approach to evaluating, selecting, and managing AI technology vendors.',
      priority: 'medium',
      timeframe: 'short-term',
      category: AssessmentCategory.VENDOR_ECOSYSTEM,
      actionItems: [
        'Define AI vendor evaluation criteria including FedRAMP status',
        'Assess current vendor AI capabilities',
        'Identify gaps requiring new vendor relationships',
        'Create vendor security and compliance requirements checklist',
        'Develop AI vendor risk assessment process',
      ],
      govConContext:
        'Federal contracts require flow-down of security and compliance requirements to vendors. FedRAMP authorization is essential for cloud-based AI tools.',
    });
  }

  // Sort by priority
  const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return recommendations;
}

export function generateReport(result: ScoringResult): AssessmentReport {
  const recommendations = generateRecommendations(result);

  const topPriorities = recommendations.slice(0, 3);
  const quickWins = recommendations.filter(
    (r) => r.timeframe === 'immediate' || r.timeframe === 'short-term'
  ).slice(0, 3);

  // Generate summary text
  const topCategory = result.categoryScores.reduce((max, cs) =>
    cs.normalizedScore > max.normalizedScore ? cs : max
  );
  const bottomCategory = result.categoryScores.reduce((min, cs) =>
    cs.normalizedScore < min.normalizedScore ? cs : min
  );

  const executiveSummary = `Your organization scored ${result.weightedScore.toFixed(0)}/100 on AI readiness, placing you at the ${result.maturityLabel} maturity level. Your strongest area is ${topCategory.categoryLabel} (${topCategory.normalizedScore.toFixed(0)}%), while ${bottomCategory.categoryLabel} (${bottomCategory.normalizedScore.toFixed(0)}%) presents the greatest opportunity for improvement.`;

  const strongCategories = result.categoryScores.filter((cs) => cs.normalizedScore >= 50);
  const strengthsAnalysis =
    strongCategories.length > 0
      ? `Your organization demonstrates strength in: ${strongCategories.map((cs) => cs.categoryLabel).join(', ')}. These capabilities provide a foundation for advancing your AI initiatives.`
      : 'Focus on building foundational capabilities across all areas to establish a base for AI adoption.';

  const weakCategories = result.categoryScores.filter((cs) => cs.normalizedScore < 50);
  const gapsAnalysis =
    weakCategories.length > 0
      ? `Priority improvement areas include: ${weakCategories.map((cs) => cs.categoryLabel).join(', ')}. Addressing these gaps will enhance your AI readiness and competitiveness.`
      : 'Your organization has strong capabilities across all areas. Focus on optimization and advanced AI opportunities.';

  return {
    scoring: result,
    recommendations,
    topPriorities,
    quickWins,
    executiveSummary,
    strengthsAnalysis,
    gapsAnalysis,
  };
}

// Convert stored responses object to AssessmentResponse array
export function responsesToArray(
  responses: Record<string, number>
): AssessmentResponse[] {
  return Object.entries(responses).map(([questionId, score]) => {
    const question = questions.find((q) => q.id === questionId);
    return {
      questionId,
      questionNumber: question?.number || 0,
      category: question?.category || AssessmentCategory.DATA_INFRASTRUCTURE,
      score,
    };
  });
}
