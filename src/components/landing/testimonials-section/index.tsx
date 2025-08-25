import { testimonials } from './config';
import { TestimonialGrid } from './testimonial-grid';

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Real Creators, Real Results
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how TikTok Shop creators transformed their businesses with data-driven insights
            </p>
          </div>

          {/* Testimonials Grid */}
          <TestimonialGrid testimonials={testimonials} />

          {/* Bottom Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold">2,847</div>
              <div className="text-sm text-muted-foreground mt-1">Creators helped</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#5A90DB]">+312%</div>
              <div className="text-sm text-muted-foreground mt-1">Avg. revenue increase</div>
            </div>
            <div>
              <div className="text-3xl font-bold">$2.4M</div>
              <div className="text-sm text-muted-foreground mt-1">Extra revenue generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold">4.9/5</div>
              <div className="text-sm text-muted-foreground mt-1">Average rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}