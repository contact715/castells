import React from 'react';
import { ArrowRight, ArrowUpRight, BarChart3, CalendarCheck, Check, FileText, Inbox, PhoneCall, RefreshCw } from 'lucide-react';
import type { NavigateFn } from '../../types';
import Breadcrumbs from '../ui/Breadcrumbs';
import SEO from '../ui/SEO';
import SchemaMarkup from '../ui/SchemaMarkup';
import CaseCover from '../ui/CaseCover';
import { SectionMark } from '../ui/SectionMark';
import { RequestStory } from '../sections/MoscoBand';
import { CASE_STUDIES } from '../../constants';
import { MOSCO, MOSCO_CASES, MOSCO_DOES, MOSCO_WE_DO } from '../../config/mosco.mjs';

/*
  Страница /mosco, 4 декабря 2026. Отвечает на три вопроса владельца бизнеса:
  что это, что с этим делать мне, и кто вы друг другу. Весь текст в
  config/mosco.mjs, правила честности записаны там же.
*/

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  inbox: Inbox,
  call: PhoneCall,
  book: CalendarCheck,
  follow: RefreshCw,
  money: FileText,
  report: BarChart3,
};

const MoscoPage: React.FC<{ onNavigate: NavigateFn }> = ({ onNavigate }) => {
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://www.castells.media';
  const cases = MOSCO_CASES.map((id) => CASE_STUDIES.find((cs) => cs.id === id)).filter((cs) => cs !== undefined);
  const contact = (event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate('contact');
  };

  return (
    <>
      <SEO
        title="Official Mosco partner | Castells Media"
        description="Mosco is where every call, form and message lands. Castells Media is an official Mosco partner: we set it up for your company and keep it running."
        canonical="/mosco"
      />
      <SchemaMarkup
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { name: 'Home', item: `${siteUrl}/` },
            { name: 'Mosco', item: `${siteUrl}/mosco` },
          ],
        }}
      />

      <div className="bg-ivory dark:bg-[#191919] pt-16 md:pt-20">
        <div className="container mx-auto px-6 pt-4 md:pt-6 pb-16 md:pb-24">
          <Breadcrumbs
            className="mb-10"
            items={[{ label: 'Home', href: '/', action: () => onNavigate('home') }, { label: 'Mosco' }]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-8">
                <img src="/partners/mosco-logo.png" alt="Mosco" width={48} height={48} className="w-12 h-12" />
                <span className="font-display text-xl font-semibold text-text-primary dark:text-white">{MOSCO.badge}</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight text-balance text-text-primary dark:text-white">
                Every request lands here,{' '}
                <span className="text-accent-text italic font-semibold">even while you are on the roof</span>
              </h1>
              <p className="text-lg md:text-xl text-text-secondary dark:text-white/65 leading-relaxed mt-6 max-w-xl">
                {MOSCO.short}
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href="/contact"
                  onClick={contact}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-button bg-black text-white dark:bg-white dark:text-black font-medium text-[15px] hover:opacity-90 transition-opacity"
                >
                  Set it up for me
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={MOSCO.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-button border border-black/20 dark:border-white/25 text-text-primary dark:text-white font-medium text-[15px] hover:border-accent transition-colors"
                >
                  mosco.ai
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <RequestStory />
          </div>
        </div>
      </div>

      <section className="bg-mint dark:bg-[#12241d] py-16 md:py-24">
        <div className="container mx-auto px-6">
          <SectionMark>What it does</SectionMark>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight text-text-primary dark:text-white mb-10 md:mb-14 max-w-3xl text-balance">
            Nothing sits in a phone <span className="text-accent-text italic font-semibold">that was busy</span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {MOSCO_DOES.map((item) => {
              const Icon = ICONS[item.id] ?? Inbox;
              return (
                <li key={item.id} className="flex gap-4">
                  <Icon className="w-6 h-6 text-accent-text shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-tight text-text-primary dark:text-white mb-2">{item.title}</h3>
                    <p className="text-text-secondary dark:text-white/65 leading-relaxed">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-forest text-white py-16 md:py-24">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-20">
          <div>
            <SectionMark onDark>What we do with it</SectionMark>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight">
              A system nobody set up <span className="text-lime italic font-semibold">is just another bill</span>
            </h2>
            <p className="text-lg text-white/75 leading-relaxed mt-5">
              So you do not get a login and a video course. You get it working, and a person who keeps it working.
            </p>
          </div>
          <ul className="divide-y divide-white/15 border-y border-white/15 self-end">
            {MOSCO_WE_DO.map((item) => (
              <li key={item} className="flex gap-4 py-4 md:py-5">
                <Check className="w-5 h-5 text-lime shrink-0 mt-1" aria-hidden="true" />
                <span className="text-lg leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory dark:bg-[#191919] py-16 md:py-24">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-normal leading-tight tracking-tight text-text-primary dark:text-white mb-8 md:mb-10">
            Where it already works
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {cases.map((cs) => (
              <li key={cs.id}>
                <a
                  href={`/case-studies/${cs.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('case-study', { id: cs.id, name: cs.client });
                  }}
                  className="group block"
                >
                  <span className="relative block aspect-[16/10] rounded-card overflow-hidden border border-black/10 dark:border-white/10">
                    <CaseCover image={cs.image} cover={cs.cover} client={cs.client} className="absolute inset-0 w-full h-full! object-cover object-top" />
                  </span>
                  <span className="block font-display text-xl text-text-primary dark:text-white mt-4 group-hover:text-accent-text transition-colors">{cs.client}</span>
                  <span className="block text-sm text-text-secondary dark:text-white/60 mt-1">{cs.location}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-16 md:mt-20 pt-10 border-t border-black/10 dark:border-white/10 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 lg:items-end">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-normal text-text-primary dark:text-white mb-3">Said plainly</h2>
              <p className="text-lg text-text-secondary dark:text-white/65 leading-relaxed max-w-2xl">{MOSCO.plain}</p>
            </div>
            <a
              href="/contact"
              onClick={contact}
              className="inline-flex items-center gap-2 self-start lg:justify-self-end lg:self-end px-6 py-3 rounded-button bg-black text-white dark:bg-white dark:text-black font-medium text-[15px] hover:opacity-90 transition-opacity"
            >
              Set it up for me
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default MoscoPage;
