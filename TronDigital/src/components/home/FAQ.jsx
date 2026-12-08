import { useState } from "react";

const faqs = [
  {
    question: "What plans are available, and what do they include?",
    answer:
      "We offer different plans designed to suit your business needs. Each plan includes features and services to help you manage and grow your digital presence.",
  },
  {
    question: "Can I switch between plans at any time?",
    answer:
      "Yes. You can switch between available plans based on your changing business requirements.",
  },
  {
    question: "Is there a free trial or demo available?",
    answer: "Contact our team to learn more about available demos and trial options.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="w-full border-t border-white/15 bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="mb-9">
          <p className="mb-5 text-[10px] uppercase tracking-wide text-purple-300">FAQ</p>

          <h2 className="text-4xl font-normal leading-tight tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Description */}
        <div className="mb-9 flex justify-end">
          <p className="max-w-[530px] text-sm leading-relaxed text-white/85 sm:text-base">
            We're here to help with any questions you have about plans, accounts, and supported
            features.
          </p>
        </div>

        {/* Categories */}
        <p className="mb-10 text-[10px] text-white/80">
          User Accounts / Plans & Features / Campaigns / Payments
        </p>

        {/* FAQ Items */}
        <div className="border-t border-white/15">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="border-b border-white/15">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-[45px_1fr_35px] items-center gap-4 py-7 text-left sm:grid-cols-[75px_1fr_45px] sm:py-9"
                >
                  <span className="self-start pt-1 text-[10px] text-white/85">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="max-w-[430px] text-xl font-normal leading-[1.2] sm:text-2xl">
                    {faq.question}
                  </span>

                  <span className="flex justify-end text-3xl font-light leading-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid grid-cols-[45px_1fr_35px] gap-4 pb-8 sm:grid-cols-[75px_1fr_45px]">
                    <span />
                    <p className="max-w-[550px] text-sm leading-relaxed text-white/55">
                      {faq.answer}
                    </p>
                    <span />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
