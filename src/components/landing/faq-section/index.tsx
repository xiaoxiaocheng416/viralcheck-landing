import { faqItems } from './config';
import { FAQHeader } from './faq-header';
import { FAQList } from './faq-list';

export function FaqSection() {
  return (
    <section id="faq" className="bg-muted/30 py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          <div className="md:w-1/3">
            <FAQHeader />
          </div>
          <div className="md:w-2/3">
            <FAQList items={faqItems} />
          </div>
        </div>
      </div>
    </section>
  );
}