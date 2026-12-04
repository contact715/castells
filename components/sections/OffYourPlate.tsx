import React from 'react';
import { SectionMark } from '../ui/SectionMark';
import { OFF_YOUR_PLATE, LEFT_FOR_YOU, WE_COME_TO_YOU } from '../../config/offer.mjs';

/*
  «Снимаем с вас весь головняк», 4 декабря 2026, вместо блока Problems.

  Владелец: «головняк мы весь забираем, всё на нас». Прежний блок объяснял,
  почему маркетинг по частям ломается: четыре карточки с рисунками, полтора
  экрана чтения. Этот показывает то же самое одним взглядом. Слева длинный
  список чужих забот, уже вычеркнутый, справа три коротких дела, которые
  остаются.

  Чёрточка нарисована псевдоэлементом: у обычного зачёркивания толщина и цвет
  зависят от браузера. Для читалок экрана смысл держит заголовок списка.
*/
const OffYourPlate: React.FC = () => (
  <section className="py-16 md:py-24 bg-ivory dark:bg-[#191919] relative">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-stretch">
        <div>
          <SectionMark>Off your plate</SectionMark>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight text-text-primary dark:text-white mb-8 md:mb-10">
            The list that
            <br />
            <span className="text-accent-text italic font-semibold">stops being yours</span>
          </h2>
          <ul className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
            {OFF_YOUR_PLATE.map((chore) => (
              <li key={chore} className="py-3.5 md:py-4">
                <span className="font-display text-lg md:text-2xl leading-snug text-text-secondary dark:text-white/60 bg-no-repeat bg-[length:100%_2px] bg-[position:0_58%] bg-linear-to-r from-accent to-accent">
                  {chore}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative bg-forest text-white rounded-card p-7 md:p-10 flex flex-col overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-1/4 slash-stripes-light opacity-50 pointer-events-none" aria-hidden="true" />
          <h3 className="relative font-display text-2xl md:text-3xl leading-tight mb-8">
            What is left <span className="text-lime italic">for you</span>
          </h3>
          <ol className="relative flex flex-col gap-7 grow">
            {LEFT_FOR_YOU.map((item) => (
              <li key={item.title}>
                <p className="font-display text-3xl md:text-4xl text-lime leading-none mb-2">{item.title}</p>
                <p className="text-white/80 text-lg leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* «Вы за нами не бегаете»: порядок связи, а не обещание результата */}
      <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-16 lg:items-end">
        <div>
          <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-tight text-text-primary dark:text-white">
            {WE_COME_TO_YOU.title}
            <br />
            <span className="text-accent-text italic font-semibold">{WE_COME_TO_YOU.accent}</span>
          </h3>
          <p className="text-lg text-text-secondary dark:text-white/65 leading-relaxed mt-5 max-w-md">
            {WE_COME_TO_YOU.close}
          </p>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6">
          {WE_COME_TO_YOU.items.map((item) => (
            <div key={item.title} className="border-t-2 border-accent pt-4">
              <dt className="font-display text-xl md:text-2xl font-semibold leading-tight text-text-primary dark:text-white mb-2">
                {item.title}
              </dt>
              <dd className="text-text-secondary dark:text-white/65 leading-relaxed">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default React.memo(OffYourPlate);
