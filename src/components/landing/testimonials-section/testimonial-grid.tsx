import { TestimonialCard } from './testimonial-card';
import type { Testimonial } from './types';

interface TestimonialGridProps {
  testimonials: Testimonial[];
}

// MKSaaS瀑布流分组函数
const chunkArray = (
  array: Testimonial[],
  chunkSize: number
): Testimonial[][] => {
  const result: Testimonial[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }
  return result;
};

export function TestimonialGrid({ testimonials }: TestimonialGridProps) {
  // 将6个testimonials分成3列，每列2个
  const testimonialChunks = chunkArray(
    testimonials,
    Math.ceil(testimonials.length / 3)
  );

  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-min">
      {testimonialChunks.map((chunk, chunkIndex) => (
        <div key={chunkIndex} className="flex flex-col gap-3">
          {chunk.map((testimonial) => (
            <TestimonialCard key={testimonial.handle} {...testimonial} />
          ))}
        </div>
      ))}
    </div>
  );
}