import { faqs } from "@/data/faqs";
import { Plus } from "lucide-react";

export function FAQSection() {
  return (
    <section id="questions" className="scroll-mt-20 bg-white pb-12 lg:pb-20">
      <div className="container grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
          Common questions
        </h2>
        <div className="border-t border-neutral-300">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-neutral-300">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-neutral-950 hover:text-primary-500 [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[68ch] pb-6 leading-relaxed text-neutral-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
