import React from 'react';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import type { NavigateFn } from '../../types';
import { CASE_STUDIES, type CaseStudy } from '../../constants';
import CaseCover, { coverAlt } from '../ui/CaseCover';
import { SectionMark } from '../ui/SectionMark';

/*
  Кейсы на главной, блок переписан 14 ноября 2026.

  Что было. Пять карточек во весь экран, которые наезжали друг на друга при
  прокрутке (components/sections/Work.tsx). Снимок сайта есть только у одного
  кейса, поэтому четыре карточки из пяти были чёрными прямоугольниками с
  инициалами, каждая высотой в экран. Раздел занимал половину главной и
  выглядел пустым.

  Что стало. Один кейс показан крупно: там, где есть и снимок сайта, который
  мы построили, и слова владельца. Остальные идут плитками с фирменной
  обложкой. Плитка честно говорит, что мы делали, и не притворяется снимком.

  4 декабря 2026: плитки без снимков заменены кадрами. У шести клиентов есть
  настоящие сайты и бренды, снятые с живых страниц и из гайдлайнов. Кейс без
  запуска подписан: видно, на каком он шаге.

  Чего здесь по-прежнему нет: чисел результата. Подтверждённых замеров по
  клиентам у нас нет, и правило сайта прежнее. Когда владелец пришлёт цифры
  или видео от клиентов, место для них — крупная карточка.
*/

interface WorkShowcaseProps {
  onNavigate?: NavigateFn;
}

const WorkShowcase: React.FC<WorkShowcaseProps> = ({ onNavigate }) => {
  const featured = CASE_STUDIES.find((cs) => cs.image && cs.testimonial) ?? CASE_STUDIES[0];
  const others = CASE_STUDIES.filter((cs) => cs.id !== featured.id).slice(0, 6);

  const open = (project: CaseStudy) => (event: React.MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('case-study', { id: project.id, name: project.client });
  };
  const goToWork = (event: React.MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('work');
  };
  const site = featured.website?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <section id="work" className="bg-ivory dark:bg-[#191919] pt-16 md:pt-24 pb-16 md:pb-24 relative z-content">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <SectionMark>Our work</SectionMark>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight text-text-primary dark:text-white">
              Clients you can look up
            </h2>
            <p className="text-lg text-text-secondary dark:text-white/60 leading-relaxed mt-4">
              The brand, the van, the site, the booking: for most of them we did it all, so it looks
              like one company wherever a customer meets it.
            </p>
          </div>
          <a
            href="/work"
            onClick={goToWork}
            className="inline-flex items-center gap-2 self-start md:self-auto shrink-0 px-6 py-3 rounded-button border border-black/15 dark:border-white/20 text-text-primary dark:text-white font-medium text-[15px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
          >
            See all work
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Крупный кейс: снимок сайта и слова владельца */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] rounded-card overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] mb-4 md:mb-6">
          <a
            href={`/case-studies/${encodeURIComponent(featured.id)}`}
            onClick={open(featured)}
            className="relative block bg-forest min-h-[260px] md:min-h-[420px] group overflow-hidden"
          >
            {/*
              Снимок стоит фоном, а не тегом img. С тегом картинка держала
              свои пропорции и оставляла под собой пустую полосу, когда текст
              справа оказывался выше неё. Подпись для читалок — в aria-label.
            */}
            {featured.image && (
              <span
                role="img"
                aria-label={coverAlt(featured.client, featured.cover)}
                className="absolute inset-0 bg-cover bg-left-top group-hover:scale-[1.02] transition-transform duration-500"
                style={{ backgroundImage: `url(${featured.image})` }}
              />
            )}
          </a>
          <div className="p-6 md:p-10 flex flex-col">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-accent-text mb-3">
              {featured.industry} · {featured.location}
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-text-primary dark:text-white mb-3">
              {featured.client}
            </h3>
            <p className="text-text-secondary dark:text-white/65 leading-relaxed mb-6">{featured.description}</p>

            {featured.testimonial && (
              <figure className="border-l-2 border-accent pl-5 mb-6">
                <Quote className="w-5 h-5 text-accent-text mb-2" aria-hidden="true" />
                <blockquote className="font-display text-lg md:text-xl text-text-primary dark:text-white leading-snug">
                  {featured.testimonial.quote}
                </blockquote>
                <figcaption className="text-sm text-text-secondary dark:text-white/60 mt-3">
                  {featured.testimonial.author}, {featured.testimonial.role}
                </figcaption>
              </figure>
            )}

            <div className="mt-auto flex flex-wrap gap-3">
              <a
                href={`/case-studies/${encodeURIComponent(featured.id)}`}
                onClick={open(featured)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-button bg-black text-white dark:bg-white dark:text-black font-medium text-sm hover:opacity-90 transition-opacity"
              >
                Read the case
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              {featured.website && (
                <a
                  href={featured.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-button border border-black/15 dark:border-white/20 text-text-primary dark:text-white font-medium text-sm hover:border-accent transition-colors"
                >
                  {site}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Остальные кейсы: снимок, имя и что мы взяли на себя */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-10 mt-10 md:mt-12">
          {others.map((project) => (
            <a
              key={project.id}
              href={`/case-studies/${encodeURIComponent(project.id)}`}
              onClick={open(project)}
              className="group block"
            >
              <span className="relative block aspect-[16/10] rounded-card overflow-hidden border border-black/10 dark:border-white/10">
                <CaseCover
                  image={project.image}
                  cover={project.cover}
                  client={project.client}
                  industry={project.industry}
                  className="absolute inset-0 w-full h-full! object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                />
                {project.status && (
                  <span className="absolute left-3 bottom-3 px-3 py-1.5 rounded-element bg-lime text-forest text-xs font-semibold">
                    {project.status}
                  </span>
                )}
              </span>
              <span className="flex items-baseline justify-between gap-4 mt-4">
                <span className="font-display text-2xl leading-tight text-text-primary dark:text-white group-hover:text-accent-text transition-colors">
                  {project.client}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 text-accent-text group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
              <span className="block text-[15px] text-text-secondary dark:text-white/60 mt-1.5">
                {project.services.join(', ')}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(WorkShowcase);
