'use client';

import { useState } from 'react';
import {
  CheckCircle,
  Download,
  FileText,
  Target,
  TrendingUp,
  Shield,
  ChevronDown,
  ChevronUp,
  Clock,
  AlertTriangle,
  Zap,
  BookOpen,
  Building2,
} from 'lucide-react';
import { AssessmentReport, MaturityLevel, Recommendation } from '@/types/assessment';
import { ScoreGauge } from './score-gauge';
import { CategoryChart, CategoryChartCompact } from './category-chart';

interface FullResultsProps {
  report: AssessmentReport;
  assessmentId: string;
}

const MATURITY_BADGE_STYLES: Record<MaturityLevel, string> = {
  [MaturityLevel.FOUNDATIONAL]: 'bg-red-100 text-red-800 border-red-200',
  [MaturityLevel.DEVELOPING]: 'bg-amber-100 text-amber-800 border-amber-200',
  [MaturityLevel.ESTABLISHED]: 'bg-blue-100 text-blue-800 border-blue-200',
  [MaturityLevel.ADVANCED]: 'bg-green-100 text-green-800 border-green-200',
};

const PRIORITY_CONFIG = {
  critical: {
    icon: AlertTriangle,
    styles: 'bg-red-100 text-red-800 border-red-200',
    label: 'Critical Priority',
  },
  high: {
    icon: Zap,
    styles: 'bg-orange-100 text-orange-800 border-orange-200',
    label: 'High Priority',
  },
  medium: {
    icon: Target,
    styles: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    label: 'Medium Priority',
  },
  low: {
    icon: Clock,
    styles: 'bg-green-100 text-green-800 border-green-200',
    label: 'Low Priority',
  },
};

const TIMEFRAME_LABELS = {
  immediate: 'Immediate (0-30 days)',
  'short-term': 'Short-term (1-3 months)',
  'medium-term': 'Medium-term (3-6 months)',
  'long-term': 'Long-term (6-12 months)',
};

export function FullResults({ report, assessmentId }: FullResultsProps) {
  const { scoring, recommendations, topPriorities, quickWins } = report;
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch(`/api/reports/${assessmentId}/pdf`);
      if (!response.ok) throw new Error('Failed to generate PDF');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-readiness-report-${assessmentId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('PDF download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header with Download */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Your Complete AI Readiness Report
          </h1>
          <p className="text-gray-600 mt-1">
            Personalized insights and recommendations for your organization
          </p>
        </div>
        <button
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          {isDownloading ? 'Generating...' : 'Download PDF Report'}
        </button>
      </div>

      {/* Executive Summary */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          Executive Summary
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          {report.executiveSummary}
        </p>
      </section>

      {/* Score Overview */}
      <section className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Overall AI Readiness Score
        </h2>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Score Gauge */}
          <div className="flex flex-col items-center">
            <ScoreGauge
              score={Math.round(scoring.weightedScore)}
              maturityLevel={scoring.maturityLevel}
              size="lg"
            />
            <div className="mt-4">
              <span
                className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border ${
                  MATURITY_BADGE_STYLES[scoring.maturityLevel]
                }`}
              >
                {scoring.maturityLabel} Maturity
              </span>
            </div>
          </div>

          {/* Maturity Description */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                What This Means for Your Organization
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {scoring.maturityDescription}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                <h4 className="font-medium text-green-800 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Strengths
                </h4>
                <p className="text-sm text-green-700">{report.strengthsAnalysis}</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                <h4 className="font-medium text-amber-800 mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Areas for Improvement
                </h4>
                <p className="text-sm text-amber-700">{report.gapsAnalysis}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Breakdown */}
      <section className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Detailed Category Analysis
        </h2>
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <CategoryChart categoryScores={scoring.categoryScores} height={350} />
          </div>
          <div>
            <h3 className="font-medium text-gray-800 mb-4">Category Insights</h3>
            <div className="space-y-4">
              {scoring.categoryScores.map((cs) => (
                <CategoryInsightCard key={cs.category} categoryScore={cs} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Wins */}
      {quickWins.length > 0 && (
        <section className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border border-green-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5 text-green-600" />
            Quick Wins
          </h2>
          <p className="text-gray-600 mb-6">
            High-impact actions you can take in the next 30-90 days
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickWins.map((rec, index) => (
              <QuickWinCard key={rec.id} recommendation={rec} index={index + 1} />
            ))}
          </div>
        </section>
      )}

      {/* Top Priorities */}
      <section className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-600" />
          Top Priorities
        </h2>
        <p className="text-gray-600 mb-6">
          Focus on these areas first for maximum impact on your AI readiness
        </p>
        <div className="space-y-4">
          {topPriorities.map((rec, index) => (
            <TopPriorityCard key={rec.id} recommendation={rec} index={index + 1} />
          ))}
        </div>
      </section>

      {/* Complete Recommendations */}
      <section className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Complete Recommendations
        </h2>
        <p className="text-gray-600 mb-6">
          All {recommendations.length} personalized recommendations based on your assessment
        </p>
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <FullRecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section className="bg-gray-900 rounded-xl p-8 text-white">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          What's Next?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-lg font-bold">
              1
            </div>
            <h3 className="font-medium">Review Top Priorities</h3>
            <p className="text-gray-400 text-sm">
              Focus on the critical and high-priority recommendations first.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-lg font-bold">
              2
            </div>
            <h3 className="font-medium">Implement Quick Wins</h3>
            <p className="text-gray-400 text-sm">
              Start with immediate actions to build momentum and show progress.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-lg font-bold">
              3
            </div>
            <h3 className="font-medium">Build Your Roadmap</h3>
            <p className="text-gray-400 text-sm">
              Create a 12-month plan incorporating all recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <div className="text-center py-4">
        <button
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 font-medium"
        >
          <Download className="w-5 h-5" />
          {isDownloading ? 'Generating PDF...' : 'Download Complete PDF Report'}
        </button>
      </div>
    </div>
  );
}

// Category Insight Card
function CategoryInsightCard({
  categoryScore,
}: {
  categoryScore: AssessmentReport['scoring']['categoryScores'][0];
}) {
  const score = Math.round(categoryScore.normalizedScore);
  const getInsight = (score: number): string => {
    if (score < 40) return 'Significant improvement needed. Focus here for maximum impact.';
    if (score <= 70) return 'Good foundation in place. Some enhancements recommended.';
    return 'Strong performance. Maintain and optimize existing practices.';
  };

  const getColor = (score: number) => {
    if (score < 40) return 'text-red-600';
    if (score <= 70) return 'text-amber-600';
    return 'text-green-600';
  };

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div className="flex-grow">
        <p className="font-medium text-gray-800 text-sm">
          {categoryScore.categoryLabel}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">{getInsight(score)}</p>
      </div>
      <span className={`font-bold text-lg ${getColor(score)}`}>{score}%</span>
    </div>
  );
}

// Quick Win Card
function QuickWinCard({
  recommendation,
  index,
}: {
  recommendation: Recommendation;
  index: number;
}) {
  return (
    <div className="bg-white rounded-lg p-4 border border-green-200 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-semibold text-xs">
          {index}
        </div>
        <div>
          <h4 className="font-medium text-gray-900 text-sm">{recommendation.title}</h4>
          <p className="text-xs text-gray-500 mt-1">
            {TIMEFRAME_LABELS[recommendation.timeframe]}
          </p>
        </div>
      </div>
    </div>
  );
}

// Top Priority Card
function TopPriorityCard({
  recommendation,
  index,
}: {
  recommendation: Recommendation;
  index: number;
}) {
  const config = PRIORITY_CONFIG[recommendation.priority];
  const PriorityIcon = config.icon;

  return (
    <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-lg p-4">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
          {index}
        </div>
        <div className="flex-grow">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-gray-900">{recommendation.title}</h4>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${config.styles}`}
            >
              <PriorityIcon className="w-3 h-3" />
              {config.label}
            </span>
          </div>
          <p className="text-gray-600 text-sm">{recommendation.description}</p>
        </div>
      </div>
    </div>
  );
}

// Full Recommendation Card (Expandable)
function FullRecommendationCard({
  recommendation,
}: {
  recommendation: Recommendation;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = PRIORITY_CONFIG[recommendation.priority];
  const PriorityIcon = config.icon;

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isExpanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-grow">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h4 className="font-semibold text-gray-900">{recommendation.title}</h4>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${config.styles}`}
              >
                <PriorityIcon className="w-3 h-3" />
                {recommendation.priority}
              </span>
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                {TIMEFRAME_LABELS[recommendation.timeframe]}
              </span>
            </div>
            <p className="text-gray-600 text-sm">{recommendation.description}</p>
          </div>
          <div className="flex-shrink-0">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-gray-100 bg-gray-50">
          <div className="pt-4 space-y-4">
            {/* Action Items */}
            <div>
              <h5 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Action Items
              </h5>
              <ul className="space-y-2">
                {recommendation.actionItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="flex-shrink-0 w-5 h-5 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* GovCon Context */}
            {recommendation.govConContext && (
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <h5 className="font-medium text-blue-800 mb-1 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  GovCon Context
                </h5>
                <p className="text-sm text-blue-700">{recommendation.govConContext}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default FullResults;
