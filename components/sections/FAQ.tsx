import React from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Highlighter } from '../ui/Highlighter';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { SectionHeader } from '../ui/Section';
import { Button } from '../ui/Button';
import { SectionMark } from '../ui/SectionMark';
import SchemaMarkup from '../ui/SchemaMarkup';

/*
  Вопросы переписаны 14 ноября 2026 под полное ежемесячное ведение. Прежние
  ответы отсылали к странице цен и к «двум тарифам». Цену теперь называют на
  созвоне, отдельные настройки не продаются, и FAQ должен говорить это теми
  же словами, что config/offer.mjs.
*/
const FAQS = [
  {
    question: "What does “your marketing department” mean?",
    answer: "One person from our side runs all of your marketing the way a head of marketing would, with a team behind them. They plan it, get the site, ads, profiles and follow-up done, and answer for how it works together. You do not hire, train or manage anyone."
  },
  {
    question: "Will I have to keep asking what you are doing?",
    answer: "No. Every week we come to you: what was done, what it brought and what is next. If we need a decision, we send one question with our own answer to it, and you say yes or no. The rest of the week you do your jobs and we do ours."
  },
  {
    question: "How much does it cost?",
    answer: "There is one monthly fee for running all of it, and your new website is inside it. We name it on the first call, once we know your trade, your city and what you already have. An extra specialist, the Mosco subscription and your ad budget are separate lines, and you see each of them before you pay."
  },
  {
    question: "Is there a setup fee or a contract?",
    answer: "Neither. The website, the ad accounts and the system for requests are built as part of the monthly work. It is month to month: no minimum term, no notice period, no cancellation fee."
  },
  {
    question: "Can I buy just a website or just an ad setup?",
    answer: "No. A site with no traffic and a campaign nobody watches both look like marketing and bring nothing. We take a company on when we can run the whole way, from the ad to the review."
  },
  {
    question: "Why do you start with one service?",
    answer: "Because one line that works is worth more than five that half work. We get one service right, from the ad to the review. Then adding budget, a city or the next service is the same steps again."
  },
  {
    question: "What is Mosco, and do I need it?",
    answer: "It is the system where your calls, forms and messages land, and where follow-up and booking happen. We are an official Mosco partner: we set it up and run it for you. Castells and Mosco share a founder, and we would rather say that ourselves. The subscription is a separate line you agree to first."
  },
  {
    question: "Who owns the site and the ad accounts?",
    answer: "You do. The website, the domain, the ad accounts and the customer list are in your name from day one. If we stop working together, all of it stays with you."
  },
  {
    question: "Do you guarantee results?",
    answer: "We do not promise a number, because nobody can promise what a market will do. What we do instead: month to month, no contract, so if a month goes badly you stop and owe nothing further."
  },
  {
    question: "What do you need from me?",
    answer: "Someone who picks up when a customer is connected, photos from real jobs (a phone is enough), and a few minutes a week to read the report and tell us what turned into paid work."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 bg-mint dark:bg-[#12241d] relative">
      <SchemaMarkup 
        type="FAQPage" 
        data={{
          mainEntity: FAQS.map(faq => ({
            question: faq.question,
            answer: faq.answer
          }))
        }}
      />
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 md:gap-24">

          {/* Left Column: Header & CTA */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="mb-8">
              <SectionMark>FAQ</SectionMark>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight mb-4">
                Questions{' '}<br />
                <span className="text-accent-text italic font-semibold">owners ask</span>
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                The ones that come up on almost every first call, answered before you have to ask.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <p className="text-sm font-semibold tracking-wide text-text-primary">
                Have another question?
              </p>
              <Button
                href="/contact"
                size="md"
                className="inline-flex items-center gap-2 group"
              >
                Talk to us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right Column: Q&A List */}
          <div className="">
            <div className="flex flex-col">
              {FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`border-b border-black/10 dark:border-white/15 ${idx === 0 ? 'border-t' : ''}`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full py-8 flex items-start justify-between gap-6 text-left group"
                    >
                      <h3 className={`font-display font-semibold text-2xl md:text-3xl transition-colors group-hover:text-accent-text ${isOpen ? 'text-accent-text' : 'text-text-primary'}`}>
                        {faq.question}
                      </h3>
                      <span className="shrink-0 mt-1">
                        {isOpen ? (
                          <Minus className="w-6 h-6 text-accent-text" />
                        ) : (
                          <Plus className="w-6 h-6 text-text-secondary group-hover:text-accent-text transition-colors" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl pb-8 font-light">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
