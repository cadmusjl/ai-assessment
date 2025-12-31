'use client';

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from '@react-pdf/renderer';
import { AssessmentReport, CategoryScore, Recommendation } from '@/types/assessment';

// Register fonts (using system fonts for simplicity)
Font.register({
  family: 'Helvetica',
  fonts: [
    { src: 'Helvetica' },
    { src: 'Helvetica-Bold', fontWeight: 'bold' },
  ],
});

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: 40,
    fontFamily: 'Helvetica',
  },
  coverPage: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e3a5f',
    padding: 40,
  },
  coverTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  coverSubtitle: {
    fontSize: 18,
    color: '#94a3b8',
    marginBottom: 40,
    textAlign: 'center',
  },
  coverScore: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 10,
  },
  coverLevel: {
    fontSize: 24,
    color: '#ffffff',
    marginBottom: 40,
  },
  coverDate: {
    fontSize: 12,
    color: '#94a3b8',
    position: 'absolute',
    bottom: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a5f',
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#1e3a5f',
    paddingBottom: 10,
  },
  subheader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 11,
    color: '#374151',
    lineHeight: 1.6,
    marginBottom: 10,
  },
  summaryBox: {
    backgroundColor: '#f0f9ff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  categoryName: {
    fontSize: 11,
    color: '#374151',
    flex: 1,
  },
  categoryScore: {
    fontSize: 11,
    fontWeight: 'bold',
    width: 50,
    textAlign: 'right',
  },
  scoreBar: {
    width: 150,
    height: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
    marginLeft: 10,
  },
  scoreBarFill: {
    height: 12,
    borderRadius: 6,
  },
  recommendationCard: {
    backgroundColor: '#f9fafb',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
  },
  recommendationTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 5,
  },
  recommendationDescription: {
    fontSize: 10,
    color: '#4b5563',
    marginBottom: 10,
  },
  priorityBadge: {
    fontSize: 8,
    color: '#ffffff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  actionItem: {
    fontSize: 10,
    color: '#374151',
    marginLeft: 15,
    marginBottom: 3,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 9,
    color: '#9ca3af',
  },
  pageNumber: {
    fontSize: 9,
    color: '#9ca3af',
  },
});

const getScoreColor = (score: number): string => {
  if (score >= 70) return '#22c55e';
  if (score >= 40) return '#eab308';
  return '#ef4444';
};

const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'critical':
      return '#dc2626';
    case 'high':
      return '#ea580c';
    case 'medium':
      return '#ca8a04';
    default:
      return '#6b7280';
  }
};

const getBorderColor = (priority: string): string => {
  switch (priority) {
    case 'critical':
      return '#dc2626';
    case 'high':
      return '#ea580c';
    case 'medium':
      return '#ca8a04';
    default:
      return '#6b7280';
  }
};

interface ReportDocumentProps {
  report: AssessmentReport;
  companyName?: string;
}

export function ReportDocument({ report, companyName }: ReportDocumentProps) {
  const { scoring, recommendations, executiveSummary, strengthsAnalysis, gapsAnalysis } = report;

  return (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={styles.coverPage}>
        <Text style={styles.coverTitle}>AI Readiness Assessment Report</Text>
        <Text style={styles.coverSubtitle}>
          {companyName || 'Your Organization'}
        </Text>
        <Text style={styles.coverScore}>{Math.round(scoring.weightedScore)}</Text>
        <Text style={styles.coverLevel}>{scoring.maturityLabel} Maturity</Text>
        <Text style={styles.coverDate}>
          Generated on {new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </Text>
      </Page>

      {/* Executive Summary */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>Executive Summary</Text>
        <View style={styles.summaryBox}>
          <Text style={styles.text}>{executiveSummary}</Text>
        </View>

        <Text style={styles.subheader}>Maturity Level: {scoring.maturityLabel}</Text>
        <Text style={styles.text}>{scoring.maturityDescription}</Text>

        <Text style={styles.subheader}>Key Strengths</Text>
        <Text style={styles.text}>{strengthsAnalysis}</Text>

        <Text style={styles.subheader}>Priority Improvement Areas</Text>
        <Text style={styles.text}>{gapsAnalysis}</Text>

        <View style={styles.footer}>
          <Text>Innovix Dynamix AI Readiness Assessment</Text>
          <Text style={styles.pageNumber}>Page 2</Text>
        </View>
      </Page>

      {/* Category Scores */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>Category Breakdown</Text>
        <Text style={styles.text}>
          Your AI readiness was evaluated across seven key dimensions. Below is your
          performance in each category.
        </Text>

        {scoring.categoryScores.map((category: CategoryScore, index: number) => (
          <View key={index} style={styles.categoryRow}>
            <Text style={styles.categoryName}>{category.categoryLabel}</Text>
            <Text style={[styles.categoryScore, { color: getScoreColor(category.normalizedScore) }]}>
              {Math.round(category.normalizedScore)}%
            </Text>
            <View style={styles.scoreBar}>
              <View
                style={[
                  styles.scoreBarFill,
                  {
                    width: `${category.normalizedScore}%`,
                    backgroundColor: getScoreColor(category.normalizedScore),
                  },
                ]}
              />
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text>Innovix Dynamix AI Readiness Assessment</Text>
          <Text style={styles.pageNumber}>Page 3</Text>
        </View>
      </Page>

      {/* Recommendations */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>Recommendations</Text>
        <Text style={styles.text}>
          Based on your assessment results, we recommend focusing on the following
          initiatives to improve your AI readiness.
        </Text>

        {recommendations.slice(0, 4).map((rec: Recommendation, index: number) => (
          <View
            key={index}
            style={[
              styles.recommendationCard,
              { borderLeftColor: getBorderColor(rec.priority) },
            ]}
          >
            <View
              style={[
                styles.priorityBadge,
                { backgroundColor: getPriorityColor(rec.priority) },
              ]}
            >
              <Text style={{ color: '#ffffff', fontSize: 8 }}>
                {rec.priority.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.recommendationTitle}>{rec.title}</Text>
            <Text style={styles.recommendationDescription}>{rec.description}</Text>
            {rec.actionItems.slice(0, 3).map((item, i) => (
              <Text key={i} style={styles.actionItem}>• {item}</Text>
            ))}
          </View>
        ))}

        <View style={styles.footer}>
          <Text>Innovix Dynamix AI Readiness Assessment</Text>
          <Text style={styles.pageNumber}>Page 4</Text>
        </View>
      </Page>

      {/* Additional Recommendations */}
      {recommendations.length > 4 && (
        <Page size="A4" style={styles.page}>
          <Text style={styles.header}>Additional Recommendations</Text>

          {recommendations.slice(4).map((rec: Recommendation, index: number) => (
            <View
              key={index}
              style={[
                styles.recommendationCard,
                { borderLeftColor: getBorderColor(rec.priority) },
              ]}
            >
              <View
                style={[
                  styles.priorityBadge,
                  { backgroundColor: getPriorityColor(rec.priority) },
                ]}
              >
                <Text style={{ color: '#ffffff', fontSize: 8 }}>
                  {rec.priority.toUpperCase()}
                </Text>
              </View>
              <Text style={styles.recommendationTitle}>{rec.title}</Text>
              <Text style={styles.recommendationDescription}>{rec.description}</Text>
              {rec.actionItems.slice(0, 3).map((item, i) => (
                <Text key={i} style={styles.actionItem}>• {item}</Text>
              ))}
              {rec.govConContext && (
                <Text style={[styles.actionItem, { fontStyle: 'italic', marginTop: 5 }]}>
                  GovCon Context: {rec.govConContext}
                </Text>
              )}
            </View>
          ))}

          <View style={styles.footer}>
            <Text>Innovix Dynamix AI Readiness Assessment</Text>
            <Text style={styles.pageNumber}>Page 5</Text>
          </View>
        </Page>
      )}

      {/* Next Steps */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>Next Steps</Text>

        <Text style={styles.subheader}>30-Day Quick Wins</Text>
        <Text style={styles.text}>
          Focus on immediate actions that can show progress and build momentum:
        </Text>
        {report.quickWins.map((rec, index) => (
          <Text key={index} style={styles.actionItem}>
            • {rec.title}
          </Text>
        ))}

        <Text style={styles.subheader}>90-Day Strategic Initiatives</Text>
        <Text style={styles.text}>
          Longer-term initiatives that will significantly improve your AI readiness:
        </Text>
        {report.topPriorities.map((rec, index) => (
          <Text key={index} style={styles.actionItem}>
            • {rec.title}
          </Text>
        ))}

        <View style={[styles.summaryBox, { marginTop: 30 }]}>
          <Text style={[styles.subheader, { marginTop: 0 }]}>Ready to Accelerate?</Text>
          <Text style={styles.text}>
            Innovix Dynamix can help you implement these recommendations and
            accelerate your AI journey. Contact us for a consultation to discuss
            your specific needs and create a customized roadmap.
          </Text>
          <Text style={[styles.text, { fontWeight: 'bold' }]}>
            Visit: innovixdynamix.com/contact
          </Text>
        </View>

        <View style={styles.footer}>
          <Text>Innovix Dynamix AI Readiness Assessment</Text>
          <Text style={styles.pageNumber}>Page 6</Text>
        </View>
      </Page>
    </Document>
  );
}
