import React from 'react';
import { Check } from 'lucide-react';
import { SectionMark } from '../ui/SectionMark';

/*
  Три способа закрыть маркетинг. Таблица появилась 14 ноября 2026 с двумя
  столбцами, 4 декабря добавлен третий: «нанять своего». Заголовок первого
  экрана обещает отдел без найма, и вопрос «а почему не нанять?» встаёт сам.

  Чужих цен и зарплат здесь нет: такие числа нам нечем подтвердить. Описано
  то, что следует из самой схемы, а не чьи-то грехи.
*/

const ROWS = [
  {
    topic: 'Who answers for the booked job',
    vendors: 'Nobody. Each vendor answers for their own piece.',
    hire: 'One person, for the parts they know how to do.',
    us: 'We do, for the whole way from the ad to the review.',
  },
  {
    topic: 'What gets done',
    vendors: 'What you remembered to order.',
    hire: 'What one pair of hands gets to.',
    us: 'Site, ads, profiles, reviews, follow-up and numbers.',
  },
  {
    topic: 'What you pay',
    vendors: 'A setup for each piece, then several monthly bills.',
    hire: 'Salary, taxes and tools, plus the people they still need.',
    us: 'One monthly fee with the site inside. Extras and ads on their own lines.',
  },
  {
    topic: 'Your time',
    vendors: 'You manage vendors between jobs.',
    hire: 'You manage an employee between jobs.',
    us: 'A few minutes a week to read one report.',
  },
  {
    topic: 'Who asks “what is going on?”',
    vendors: 'You do, three times, in three chats.',
    hire: 'You do, every Monday.',
    us: 'Nobody. We come to you with what was done and what is next.',
  },
  {
    topic: 'If you stop',
    vendors: 'Depends on whose name the site and accounts are in.',
    hire: 'You let a person go and start looking again.',
    us: 'Month to month. The site, accounts and customer list stay yours.',
  },
];

const COLUMNS = [
  { key: 'vendors', label: 'Three vendors' },
  { key: 'hire', label: 'Hire someone' },
  { key: 'us', label: 'Castells' },
] as const;

const Compare: React.FC = () => (
  <section className="py-16 md:py-24 bg-forest text-white relative overflow-hidden">
    <div className="container mx-auto px-6 relative">
      <div className="mb-10 md:mb-12 max-w-2xl">
        <SectionMark onDark>Three ways to get marketing done</SectionMark>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight">
          Two of them
          <br />
          <span className="text-lime italic font-semibold">give you another job</span>
        </h2>
      </div>

      {/* Компьютер: таблица */}
      <div className="hidden lg:block rounded-card overflow-hidden border border-white/15">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <td className="p-5 bg-forest-deep w-[20%]" />
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`p-5 font-display text-xl font-semibold w-[26%] ${column.key === 'us' ? 'bg-lime text-forest' : 'bg-forest-deep text-white/80'}`}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.topic} className="border-t border-white/10">
                <th scope="row" className="p-5 font-display text-lg font-semibold align-top">{row.topic}</th>
                <td className="p-5 align-top text-white/70">{row.vendors}</td>
                <td className="p-5 align-top text-white/70">{row.hire}</td>
                <td className="p-5 align-top bg-lime/95 text-forest font-medium">
                  <span className="flex items-start gap-3">
                    <Check className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
                    {row.us}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Телефон: карточка на каждую строку */}
      <div className="lg:hidden flex flex-col gap-4">
        {ROWS.map((row) => (
          <div key={row.topic} className="rounded-card overflow-hidden border border-white/15">
            <h3 className="font-display text-xl font-semibold px-5 pt-5 pb-3">{row.topic}</h3>
            <dl className="px-5 pb-4 space-y-3 text-white/75">
              <div><dt className="text-sm text-white/55">Three vendors</dt><dd>{row.vendors}</dd></div>
              <div><dt className="text-sm text-white/55">Hire someone</dt><dd>{row.hire}</dd></div>
            </dl>
            <p className="bg-lime text-forest font-medium px-5 py-4">
              <span className="block text-sm font-semibold">Castells</span>
              {row.us}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default React.memo(Compare);
