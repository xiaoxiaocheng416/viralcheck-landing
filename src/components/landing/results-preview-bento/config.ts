import { AlertTriangle, BarChart3, Clock, Lightbulb, Sparkles, Target, TrendingDown, TrendingUp } from 'lucide-react';

export const cardStyles = {
  hover: 'hover:shadow-md transition-shadow',
  iconContainer: 'p-2 rounded-lg bg-muted',
  iconColor: 'text-[#5A90DB]',
  accentText: 'text-[#5A90DB]',
};

export const resultsData = {
  hookGrade: {
    score: 'C+',
    title: 'Hook Effectiveness Grade',
    description: 'A-F rating with specific improvements',
    icon: Target,
    improvements: ['Stronger opening statement', 'Reduce setup time by 2 seconds'],
  },
  timeline: {
    title: 'Frame-by-Frame Timeline',
    description: 'Engagement prediction for every second',
    icon: Clock,
    data: [
      { time: '0-3s', engagement: 89, label: 'High attention' },
      { time: '15-20s', engagement: 34, label: 'Drop-off risk' },
      { time: '25-30s', engagement: 45, label: 'Recovery needed' },
    ],
  },
  issues: {
    title: 'Critical Issues Identified',
    description: 'Top 3 problems hurting your conversions',
    icon: AlertTriangle,
    problems: [
      'Weak product reveal (lost 47% viewers)',
      'No clear CTA',
      'Poor lighting at 0:23',
    ],
  },
  predictions: {
    title: 'Performance Predictions',
    description: 'Estimated metrics before you publish',
    icon: BarChart3,
    metrics: {
      ctr: '3.2%',
      viewDuration: '18.5s',
      conversionProb: 'Medium-High',
      reach: '50K-120K views',
      revenue: '$3,400-8,200',
    },
  },
  engagementCurve: {
    title: 'Engagement Curve',
    description: 'Viewer retention throughout video',
    icon: TrendingDown,
    data: {
      dropPoint: '15s',
      recoveryPoint: '25s',
      avgRetention: '62%',
      curve: [
        { time: 0, value: 100 },
        { time: 3, value: 89 },
        { time: 10, value: 75 },
        { time: 15, value: 34 },
        { time: 20, value: 38 },
        { time: 25, value: 45 },
        { time: 30, value: 42 },
      ],
    },
  },
  overallScore: {
    score: 7.2,
    maxScore: 10,
    title: 'Overall Viral Score',
    status: 'Ready for optimization',
    icon: TrendingUp,
    analysis: {
      coreJudgment: 'Strong creator performance with good narrative structure, but limited by product category saturation.',
      dimensions: {
        market: { 
          label: 'Market Saturation', 
          score: 6, 
          maxScore: 10,
          description: 'Medium Competition' 
        },
        product: { 
          label: 'Product Potential', 
          grade: 'B', 
          description: 'Good Visual Appeal' 
        },
        creator: { 
          label: 'Creator Performance', 
          score: 8, 
          maxScore: 10,
          description: 'Excellent Delivery' 
        },
      },
      insights: {
        highlight: {
          icon: Sparkles,
          title: 'Biggest Highlight',
          text: 'Exceptional storytelling and authentic peer-to-peer tone that builds trust effectively.',
        },
        recommendation: {
          icon: Lightbulb,
          title: 'Strategic Recommendation',
          text: 'Focus on unique visual hooks in first 3 seconds to improve retention in saturated market.',
        },
      },
    },
  },
};