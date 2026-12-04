import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { NavigateFn } from '../../types';
import { SectionMark } from '../ui/SectionMark';
import { LINE } from '../../config/offer.mjs';

/*
  Линия от рекламы до отзыва, 4 декабря 2026, вместо четырёх карточек с
  составом ведения (ServicesConstellationSection).

  Владелец сравнивает работу с конвейером: один товар, одна лента, любой
  объём. Четыре карточки читались как четыре услуги, из которых выбирают.
  Линия так не читается: станции идут подряд, и видно, что вынуть одну нельзя.
  Станция «вы делаете работу» выделена, она единственная остаётся клиенту.

  Подробный состав стоит на /services.
*/
interface TheLineProps {
  onNavigate?: NavigateFn;
}

const TheLine: React.FC<TheLineProps> = ({ onNavigate }) => (
  <section className="py-16 md:py-24 bg-mint dark:bg-[#12241d] relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="mb-10 md:mb-14 max-w-3xl">
        <SectionMark>How it works</SectionMark>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight text-text-primary dark:text-white">
          One line, from the ad
          <br />
          <span className="text-accent-text italic font-semibold">to the review</span>
        </h2>
        <p className="text-lg text-text-secondary dark:text-white/65 leading-relaxed mt-4">
          A factory makes one product on one line, and then it can make a thousand. We build the same thing
          for one of your services, and run every station except yours.
        </p>
      </div>

      <ol className="relative grid grid-cols-1 lg:grid-cols-7 gap-0 lg:gap-3">
        {/* Лента: на компьютере лежит под станциями, на телефоне идёт сбоку */}
        <div className="absolute left-[21px] top-4 bottom-4 w-[3px] lg:left-0 lg:right-0 lg:top-[21px] lg:bottom-auto lg:w-auto lg:h-[3px] bg-forest/25 dark:bg-white/20" aria-hidden="true" />
        {LINE.map((station, index) => (
          <li
            key={station.title}
            className={`relative flex lg:flex-col gap-5 lg:gap-4 py-4 lg:py-0 ${station.yours ? 'lg:-mx-1' : ''}`}
          >
            <span
              className={`relative z-10 w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-display text-xl leading-none ${
                station.yours ? 'bg-lime text-forest ring-4 ring-forest dark:ring-lime/40' : 'bg-forest text-lime'
              }`}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className={station.yours ? 'bg-forest text-white rounded-inner p-4 grow' : 'lg:pr-2 pt-1 lg:pt-0 lg:px-1'}>
              <h3 className={`font-display text-xl font-semibold leading-tight mb-2 ${station.yours ? 'text-lime' : 'text-text-primary dark:text-white'}`}>
                {station.title}
              </h3>
              <p className={`text-[15px] leading-relaxed ${station.yours ? 'text-white/85' : 'text-text-secondary dark:text-white/65'}`}>
                {station.text}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 md:mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8 border-t border-forest/20 dark:border-white/15">
        <p className="font-display text-xl md:text-2xl leading-snug text-text-primary dark:text-white max-w-2xl">
          Under all of it runs one report: which ad brought which job, and what it cost.
        </p>
        <a
          href="/services"
          onClick={(event) => {
            if (!onNavigate) return;
            event.preventDefault();
            onNavigate('services');
          }}
          className="inline-flex items-center gap-2 self-start sm:self-auto shrink-0 px-6 py-3 rounded-button border border-black/20 dark:border-white/25 text-text-primary dark:text-white font-medium text-[15px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
        >
          Everything we take over
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default React.memo(TheLine);
