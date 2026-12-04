import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { NavigateFn } from '../../types';
import { SectionMark } from '../ui/SectionMark';
import { MOSCO, MOSCO_STORY } from '../../config/mosco.mjs';

/*
  Mosco на главной, 4 декабря 2026. Стоит сразу после линии: там сказано, что
  каждая заявка попадает в одно место, а здесь видно, что это за место.

  Вместо снимка чужого экрана показана одна заявка по шагам. Это пример, он
  так и подписан: выдавать его за историю клиента нельзя.
*/

/** Одна заявка от формы до отзыва. Используется здесь и на /mosco. */
export const RequestStory: React.FC = () => (
  <figure className="bg-white dark:bg-[#1f1d1c] text-text-primary dark:text-white rounded-card border border-black/10 dark:border-white/10 p-6 md:p-8">
    <ol className="relative">
      <div className="absolute left-[7px] top-3 bottom-8 w-px bg-black/15 dark:bg-white/20" aria-hidden="true" />
      {MOSCO_STORY.map((step, index) => (
        <li key={step.what} className="relative pl-8 pb-6 last:pb-0">
          <span
            className={`absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-[3px] border-white dark:border-[#1f1d1c] ${index === 1 ? 'bg-accent ring-2 ring-accent' : 'bg-forest dark:bg-lime'}`}
            aria-hidden="true"
          />
          <p className="text-sm text-text-secondary dark:text-white/55">{step.when}</p>
          <p className="font-display text-xl font-semibold leading-snug mt-0.5">{step.what}</p>
          <p className="text-[15px] text-text-secondary dark:text-white/65 leading-relaxed mt-1">{step.detail}</p>
        </li>
      ))}
    </ol>
    <figcaption className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 text-sm text-text-secondary dark:text-white/55">
      An example of one request, from the form to the review.
    </figcaption>
  </figure>
);

const MoscoBand: React.FC<{ onNavigate?: NavigateFn }> = ({ onNavigate }) => (
  <section className="py-16 md:py-24 bg-ivory dark:bg-[#191919]">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div>
          <SectionMark>{MOSCO.badge}</SectionMark>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight text-text-primary dark:text-white">
            The phone rings once.
            <br />
            <span className="text-accent-text italic font-semibold">The customer is on the line</span>
          </h2>
          <p className="text-lg text-text-secondary dark:text-white/65 leading-relaxed mt-5 max-w-xl">{MOSCO.short}</p>
          <div className="flex items-center gap-4 mt-8">
            <img src="/partners/mosco-logo.png" alt="" width={44} height={44} loading="lazy" className="w-11 h-11" />
            <p className="text-[15px] text-text-secondary dark:text-white/65 leading-snug max-w-xs">
              You do not have to learn another program. You pick up, we do the rest of it.
            </p>
          </div>
          <a
            href="/mosco"
            onClick={(event) => {
              if (!onNavigate) return;
              event.preventDefault();
              onNavigate('mosco');
            }}
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-button border border-black/20 dark:border-white/25 text-text-primary dark:text-white font-medium text-[15px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
          >
            What Mosco does for you
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <RequestStory />
      </div>
    </div>
  </section>
);

export default React.memo(MoscoBand);
