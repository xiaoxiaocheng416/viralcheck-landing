import { Brain, TrendingUp, Upload } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface StepData {
  id: string;
  number: string;
  title: string;
  time: string;
  icon: LucideIcon;
  shortDescription: string;
  fullDescription: string;
  features: string[];
}

export const stepsConfig: StepData[] = [
  {
    id: 'step1',
    number: '01',
    title: 'Upload Your Video',
    time: '10 seconds',
    icon: Upload,
    shortDescription: 'Drag and drop or paste link',
    fullDescription:
      'Simply drag and drop your video file or paste your TikTok link. Our system accepts all major video formats and handles the processing automatically.',
    features: [
      'Supports MP4, MOV, AVI formats',
      'Direct TikTok link import',
      'Max file size: 500MB',
      'Secure upload processing',
    ],
  },
  {
    id: 'step2',
    number: '02',
    title: 'AI Analysis',
    time: '30 seconds',
    icon: Brain,
    shortDescription: 'Professional video analysis',
    fullDescription:
      'Our AI analyzes over 50 key performance indicators including hook effectiveness, visual engagement, script quality, and conversion potential.',
    features: [
      'Hook effectiveness scoring',
      'Frame-by-frame analysis',
      'Audio quality assessment',
      'Conversion trigger detection',
    ],
  },
  {
    id: 'step3',
    number: '03',
    title: 'Get Results',
    time: 'Instant',
    icon: TrendingUp,
    shortDescription: 'Actionable insights delivered',
    fullDescription:
      'Receive detailed insights with specific recommendations. See exactly what to change and how it will impact your video performance.',
    features: [
      'Comprehensive report',
      'Priority recommendations',
      'Performance predictions',
      'Custom improvement tips',
    ],
  },
];

export const headerConfig = {
  title: 'From Upload to Insights in 3 Steps',
  subtitle: 'The fastest way to understand why your videos succeed or fail',
};