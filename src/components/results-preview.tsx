'use client';

import {
  CheckCircle,
  FileText,
  Target,
  TrendingUp,
  Shield,
  Star,
  Lock
} from 'lucide-react';
import { AssessmentReport, MaturityLevel } from '@/types/assessment';
import { ScoreGauge } from './score-gauge';
import { CategoryChart } from './category-chart';
import { PaymentButton } from './payment-button';

interface ResultsPreviewProps {
  report: AssessmentReport;
  assessmentId: string;
}

const MATURITY_BADGE_STYLES: Record<MaturityLevel, string> = {
  [MaturityLevel.FOUNDATIONAL]: 'bg-red-100 text-red-800 border-red-200',
  [MaturityLevel.DEVELOPING]: 'bg-amber-100 text-amber-800 border-amber-200',
  [MaturityLevel.ESTABLISHED]: 'bg-blue-100 text-blue-800 border-blue-200',
  [MaturityLevel.ADVANCED]: 'bg-green-100 text-green-800 border-green-200',
};

const INCLUDED_FEATURES = [
  { icon: FileText, text: 'Comprehensive 15+ page PDF report' },
  { icon: Target, text: 'Personalized action plan with priorities' },
  { icon: TrendingUp, text: 'Detailed category-by-category analysis' },
  { icon: Shield, text: 'GovCon-specific compliance recommendations' },
  { icon: Star, text: 'Quick wins for immediate improvement' },
];

export function ResultsPreview({ report, assessmentId }: ResultsPreviewProps) {
  const { scoring, recommendations } = report;
  const previewRecommendations = recommendations.slice(0, 2);
  const hiddenCount = Math.max(0, recommendations.length - 2);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Your AI Readiness Assessment Results
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          See how your organization compares and get actionable recommendations
          to improve your AI readiness for federal contracting.
        </p>
      </div>

      {/* Score Overview */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Score Gauge */}
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Overall AI Readiness Score
            </h2>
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
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">
              What This Means
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {scoring.maturityDescription}
            </p>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This is a preview of your results.
                Unlock the full report for detailed insights and personalized recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Category Performance
        </h2>
        <CategoryChart categoryScores={scoring.categoryScores} height={300} />
      </div>

      {/* Recommendations Preview */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Top Recommendations
          </h2>
          <span className="text-sm text-gray-500">
            Preview: {previewRecommendations.length} of {recommendations.length}
          </span>
        </div>

        <div className="space-y-4">
          {/* Visible Recommendations */}
          {previewRecommendations.map((rec, index) => (
            <RecommendationCard key={rec.id} recommendation={rec} index={index + 1} />
          ))}

          {/* Blurred/Locked Recommendations */}
          {hiddenCount > 0 && (
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/80 to-white z-10 flex flex-col items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 text-center shadow-lg border border-gray-200">
                  <Lock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-700 font-medium">
                    +{hiddenCount} more recommendations
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Unlock the full report to see all insights
                  </p>
                </div>
              </div>
              {/* Blurred preview items */}
              <div className="blur-sm pointer-events-none space-y-4 opacity-60">
                {recommendations.slice(2, 4).map((rec, index) => (
                  <RecommendationCard
                    key={rec.id}
                    recommendation={rec}
                    index={index + 3}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-xl p-8 text-white">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-2xl font-bold">
            Unlock Your Complete AI Readiness Report
          </h2>
          <p className="text-blue-100">
            Get your personalized roadmap to AI success in federal contracting.
            Our comprehensive report includes everything you need to take action.
          </p>

          {/* Features List */}
          <div className="grid sm:grid-cols-2 gap-4 text-left mt-6">
            {INCLUDED_FEATURES.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-blue-50">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Payment Button */}
          <div className="pt-4">
            <PaymentButton
              assessmentId={assessmentId}
              price="$99"
              className="bg-white text-blue-700 hover:bg-blue-50"
            />
          </div>

          {/* Trust Signals */}
          <div className="flex flex-wrap justify-center gap-6 pt-4 text-sm text-blue-200">
            <span className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              30-day money-back guarantee
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              Instant PDF download
            </span>
          </div>
        </div>
      </div>

      {/* Executive Summary Preview */}
      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Executive Summary Preview
        </h3>
        <p className="text-gray-600">{report.executiveSummary}</p>
      </div>
    </div>
  );
}

interface RecommendationCardProps {
  recommendation: AssessmentReport['recommendations'][0];
  index: number;
}

function RecommendationCard({ recommendation, index }: RecommendationCardProps) {
  const priorityStyles = {
    critical: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800',
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm">
          {index}
        </div>
        <div className="flex-grow">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-gray-900">{recommendation.title}</h4>
            <span
              className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                priorityStyles[recommendation.priority]
              }`}
            >
              {recommendation.priority}
            </span>
          </div>
          <p className="text-gray-600 text-sm">{recommendation.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ResultsPreview;
