/*
  Оффер Castells Media. ОДИН источник на весь сайт.

  Почему файл появился 14 ноября 2026. Владелец сменил позиционирование:
  мы больше не продаём отдельные услуги и разовые настройки («сайт от»,
  «настройка CRM от», «один канал»). Мы продаём одно: полное ведение
  маркетинга каждый месяц. Строим с нуля всё, чего у клиента нет, и дальше
  ведём всё сами.

  Решения владельца от 14 ноября 2026:
  1. Цена на сайте не публикуется, её называют на созвоне.
  2. Платы за запуск нет: сайт, кабинеты и CRM строятся в счёт месячной платы.
  3. Страницы отдельных услуг остаются, но описывают часть ведения, а не
     отдельную покупку.

  Состав ведения один и тот же на главной, на странице услуг, на странице
  «как считается цена», в описаниях для поиска и в файле для нейросетей.
  Чтобы он не разъехался так же, как когда-то разъехались цены и меню, все
  эти места читают его отсюда.

  Файл в формате .mjs по той же причине, что config/pricing.mjs: его читает и
  приложение в браузере, и генератор статических страниц в Node.

  4 декабря 2026 владелец уточнил подачу: «маркетинг-директор в аренду», но
  клиент не знает, что такое маркетинг-директор. Поэтому продаём понятное:
  «ваш отдел маркетинга без найма», весь головняк на нас. Тогда же:
  1. Страницы отдельных услуг сняты с сайта (пункт 3 выше отменён), их адреса
     перенаправляются на /services.
  2. Месячная плата покрывает того, кто ведёт проект, и новый сайт.
     Дополнительные люди, подписка на Mosco и разовые вещи вроде съёмки идут
     отдельными строками, и клиент видит каждую до оплаты. Поэтому фразы «одна
     плата за всю работу» на сайте больше быть не должно.
  3. Начинаем с одного направления и строим один путь от рекламы до отзыва.

  ЧТО СЮДА НЕ КЛАДЁМ. Сроки, проценты, число заявок и любые обещания
  результата. Здесь только то, что мы делаем, и условия, которые подтвердил
  владелец.
*/

/** Одной строкой: что мы продаём. */
export const OFFER = {
  name: 'Your marketing department',
  line: 'One team runs all of your marketing and answers for all of it.',
  audience: 'HVAC, plumbing, appliance repair and remodeling companies',
  /** Что стоит под заголовком первого экрана и в описании для поиска. */
  summary:
    'We take the whole headache: the website, the ads, Google and Yelp, the reviews, ' +
    'the follow-up on every request and the numbers. One person runs all of it and answers for it.',
};

/**
 * «Вы за нами не бегаете». Владелец, 4 декабря 2026: «не клиент бегает за нами
 * и спрашивает, а где, что и как, а наоборот: клиент занимается своими делами,
 * мы своими». Обещаем порядок связи, а не сроки и не числа.
 */
export const WE_COME_TO_YOU = {
  title: 'You never chase us.',
  accent: 'We come to you',
  items: [
    { title: 'What was done', text: 'This week, in plain words, with links you can open.' },
    { title: 'What it brought', text: 'Calls, requests and booked jobs, and what each of them cost.' },
    { title: 'What is next', text: 'Already decided and already moving. If we need a yes from you, it is one question.' },
  ],
  close: 'You run your business. We run ours. Nobody has to ask “so, what is going on?”',
};

/** Что перестаёт быть заботой владельца. Ситуации, без чисел и без обещаний. */
export const OFF_YOUR_PLATE = [
  'Asking the agency what is going on',
  'Chasing the web guy for a small fix',
  'Checking the ad account between jobs',
  'Calling back a request two hours late',
  'Answering reviews at night',
  'Posting job photos to Google and Yelp',
  'Following up on estimates that went quiet',
  'Paying three bills and guessing which one works',
];

/** Что остаётся владельцу. */
export const LEFT_FOR_YOU = [
  { title: 'Pick up', text: 'when we connect you with a customer.' },
  { title: 'Do the job', text: 'and take a few photos when it is done.' },
  { title: 'Read one report', text: 'a week, in plain numbers.' },
];

/**
 * Путь клиента от рекламы до отзыва: то, что мы строим и ведём как одну линию.
 * Станция с полем yours остаётся за клиентом, остальное наше.
 */
export const LINE = [
  { title: 'They find you', text: 'Google, Yelp, Facebook and Instagram, for the jobs you want more of.' },
  { title: 'They get it', text: 'Your site and profiles say what you do and where in five seconds.' },
  { title: 'They ask', text: 'A call, a form or a message. All of it lands in one place.' },
  { title: 'You talk', text: 'The system rings you and connects the customer while they are still looking.' },
  { title: 'They decide', text: 'Every estimate gets a follow-up until there is a yes or a no.' },
  { title: 'You do the job', text: 'This one is yours. It is the only one that is.', yours: true },
  { title: 'They tell others', text: 'Photos go up, a review is asked for, and every review gets an answer.' },
];

/**
 * Четыре части ведения. Это НЕ отдельные продукты: клиент получает все
 * четыре. Отдельных страниц у частей нет: всё описано на /services.
 */
export const OFFER_PARTS = [
  {
    id: 'found',
    title: 'People find you',
    short: 'Website and local profiles',
    promise:
      'We build your website and your Google and Yelp profiles, then keep them current, so a search in your city leads to you.',
    includes: [
      'Website and landing pages, built and kept up to date',
      'Google Business Profile and Yelp profile',
      'Local search pages for your services and cities',
      'Logo, colours and templates when you need them',
    ],
    forYou: 'someone two blocks away searches for your service and finds someone else',
  },
  {
    id: 'ads',
    title: 'Ads bring calls',
    short: 'Google, Meta and Yelp ads',
    promise:
      'Google, Meta and Yelp ads for your service area, built by us and checked every week, not launched once and left alone.',
    includes: [
      'Google Ads',
      'Meta Ads (Facebook, Instagram)',
      'Yelp Ads',
      'Ad texts, images and video edits from your job footage',
    ],
    forYou: 'the phone goes quiet out of season and you just wait it out',
  },
  {
    id: 'follow-up',
    title: 'No request gets lost',
    short: 'CRM and follow-up',
    promise:
      'Calls, forms and messages land in one place, and every one of them gets an answer and a follow-up.',
    includes: [
      'Mosco, the system where every request lands, set up and run by us',
      'Calls, forms and messages in one inbox',
      'Follow-up reminders after a call or an estimate',
      'Asking for reviews and answering them',
    ],
    forYou: 'a missed call means a lost job and nobody calls back',
  },
  {
    id: 'numbers',
    title: 'You see what it brings',
    short: 'Tracking and a weekly report',
    promise:
      'One report covers every channel, so you see where the calls came from without logging in anywhere.',
    includes: [
      'Call and form tracking',
      'A weekly report in plain numbers',
      'One plan for all channels, adjusted as we learn',
      'You talk to the person doing the work',
    ],
    forYou: 'you pay for marketing every month and cannot say what it brought',
  },
];

/** Условия. Каждое подтверждено владельцем. */
export const OFFER_TERMS = [
  {
    title: 'One monthly fee',
    text: 'It covers the person who runs all of it: the plan, the ads, the profiles and the people doing the work. You hear the number on the first call.',
  },
  {
    title: 'Your new site is inside it',
    text: 'No setup fee. The website, the ad accounts and the system for requests are built as part of the monthly work.',
  },
  {
    title: 'Extras are agreed first',
    text: 'An extra specialist, the Mosco subscription or a photo shoot is a separate line. You see it and say yes before you pay for it.',
  },
  {
    title: 'Ad budget is separate',
    text: 'It goes straight from your card to Google, Meta and Yelp. You see every dollar in your own account, and we never take a cut of it.',
  },
  {
    title: 'Month to month',
    text: 'No contract and no minimum term. If you want to stop, you stop: no notice period, no cancellation fee.',
  },
  {
    title: 'Everything is yours',
    text: 'The website, the domain, the ad accounts and the customer list are in your name from day one, and they stay with you.',
  },
];

/** Как начинается работа. Без сроков: срок зависит от того, что уже есть. */
export const OFFER_STEPS = [
  {
    title: 'We test you like a customer',
    text: 'We look you up, send a request and watch: what a customer sees, how fast someone calls back, and who calls first.',
  },
  {
    title: 'You see the plan and the price',
    text: 'What is losing you jobs, what we would do first and what it costs. You hear all of it before you pay anything.',
  },
  {
    title: 'We build one line that works',
    text: 'One service first, from the ad to the review. Site, profiles, ad accounts and the system for requests, all in your name.',
  },
  {
    title: 'We run it, then we grow it',
    text: 'When the line holds, we add budget, cities or the next service. You get a report every week and keep doing the jobs.',
  },
];

/** Готовое предложение об условиях для описаний страниц и текстов. */
export const TERMS_SENTENCE =
  'One monthly fee, named on the first call, with the new website inside it. Anything extra is agreed first. ' +
  'No setup fee, no contract. The ad budget goes straight to Google, Meta and Yelp.';

/** Короткий список частей одной строкой — для описаний и файла для нейросетей. */
export const PARTS_SENTENCE =
  'website and local profiles, ads on Google, Meta and Yelp, CRM and follow-up, tracking and weekly reporting';
