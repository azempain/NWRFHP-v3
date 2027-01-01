"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faqs";
import { useInView } from "@/hooks/use-in-view";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref: headerRef, isInView: headerInView } = useInView<HTMLDivElement>();
  const { ref: faqRef, isInView: faqInView } = useInView<HTMLDivElement>();

  return (
    <section className="py-10 lg:py-16 bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Header */}
          <div
            ref={headerRef}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <span
              className={`inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 rounded-full transition-animate ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              FAQ
            </span>
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6 transition-animate delay-100 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              Frequently Asked{" "}
              <span className="text-gradient">Questions</span>
            </h2>
            <p
              className={`text-lg text-neutral-600 mb-8 transition-animate delay-200 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              Find answers to common questions about our healthcare programs and services.
            </p>

            <div
              className={`flex items-start gap-4 p-6 rounded-2xl bg-primary-50 border border-primary-100 transition-animate delay-300 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                <HelpCircle className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-1">Still have questions?</h3>
                <p className="text-sm text-neutral-600 mb-2">
                  Our team is here to help you with any inquiries.
                </p>
                <a
                  href="/contact"
                  className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                >
                  Contact us →
                </a>
              </div>
            </div>
          </div>

          {/* Right - FAQ Items */}
          <div ref={faqRef} className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl border border-neutral-200 overflow-hidden hover:border-primary-200 transition-all duration-300 ${faqInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-neutral-50 transition-colors duration-200"
                >
                  <span className="font-semibold text-neutral-900 pr-4">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    openIndex === index
                      ? "bg-primary-600 text-white"
                      : "bg-neutral-100 text-neutral-600"
                  }`}>
                    {openIndex === index ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    openIndex === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-2 text-neutral-600 leading-relaxed border-t border-neutral-100">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
