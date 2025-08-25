import type { FAQItem } from './types';

export const faqItems: FAQItem[] = [
  {
    id: 'item-1',
    icon: 'trending-up',
    question: 'How accurate is the viral prediction?',
    answer:
      "Our AI has been trained on over 100,000 viral TikTok Shop videos and achieves 89% accuracy in predicting video performance. We analyze the same factors that TikTok's algorithm uses: hook effectiveness, engagement patterns, and conversion triggers. While we can't guarantee virality, our users see an average 312% improvement in conversion rates.",
  },
  {
    id: 'item-2',
    icon: 'video',
    question: 'What video formats and platforms do you support?',
    answer:
      'We support all major video formats (MP4, MOV, AVI, MKV) up to 100MB and 5 minutes in length. While our AI is specifically trained on TikTok Shop content, the insights apply to Instagram Reels, YouTube Shorts, and other short-form video platforms. You can upload files directly or paste TikTok links for analysis.',
  },
  {
    id: 'item-3',
    icon: 'bar-chart-3',
    question: 'How is this different from other video analytics tools?',
    answer:
      'Most tools only show you what happened after posting. We predict performance before you publish. Our AI analyzes psychological triggers, conversion patterns, and viral mechanics - not just basic metrics like views and likes. We also provide specific, actionable improvements and custom script templates based on your content.',
  },
  {
    id: 'item-4',
    icon: 'x-circle',
    question: 'Can I cancel my subscription anytime?',
    answer:
      "Absolutely. You can cancel your subscription anytime with just one click from your dashboard. There are no cancellation fees or long-term contracts. If you cancel, you'll retain access to all features until the end of your current billing period.",
  },
  {
    id: 'item-5',
    icon: 'shield-check',
    question: "Do you offer refunds if I'm not satisfied?",
    answer:
      "Yes! We offer a 30-day money-back guarantee on all paid plans. If you're not completely satisfied with the insights and improvements to your video performance, contact our support team for a full refund. We're confident in our technology, but we want you to be completely happy with your results.",
  },
];