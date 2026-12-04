/*
  Mosco на сайте Castells. ОДИН источник для главной, страницы /mosco,
  описаний для поиска и файла для нейросетей. Заведён 4 декабря 2026.

  Владелец: «добавь Mosco на сайт, мы официальные партнёры Mosco, и какой-то
  раздел, может быть, страницу с ним».

  Правила этого файла:
  1. Пишем только то, что уже работает у клиентов. Автоматической публикации
     работ в Google здесь нет: она не готова.
  2. У Castells и Mosco один основатель, и мы говорим это прямо. То же самое
     честно сказано в академии (data/academy.ts). Слово «партнёр» без этой
     строки было бы полуправдой.
  3. Цены подписки здесь нет, как и остальных цен: её называют на созвоне.
  4. Roman Service в списке клиентов на Mosco нет, пока он не разрешил.
*/

export const MOSCO = {
  badge: 'Official Mosco partner',
  url: 'https://mosco.ai/',
  short:
    'Mosco is the system where every call, form and message lands. We set it up around the way you work, and we keep it running.',
  plain:
    'Castells and Mosco share a founder. We say it here so you do not find out later. The subscription is its own line, and you agree to it before you pay for it.',
};

/** Одна заявка от начала до отзыва. Пример, а не история клиента. */
export const MOSCO_STORY = [
  { when: 'Tue 2:14 PM', what: 'A form from your site', detail: '“AC is running but not cooling. Can someone come this week?”' },
  { when: 'Seconds later', what: 'Your phone rings', detail: 'You press one button and you are talking to the customer.' },
  { when: 'Tue 2:20 PM', what: 'The visit is on the calendar', detail: 'The customer gets a text with the day and the time.' },
  { when: 'Thursday', what: 'You send the estimate', detail: 'If there is no answer, the follow-up goes out without you.' },
  { when: 'After the job', what: 'A review is asked for', detail: 'And when it comes in, it gets an answer.' },
];

export const MOSCO_DOES = [
  { id: 'inbox', title: 'One place for everything', text: 'Calls, site forms, texts, WhatsApp, Facebook, Instagram and Yelp in one list, with the whole history of each customer.' },
  { id: 'call', title: 'It calls you first', text: 'A new request rings your phone and connects you with the customer while they are still looking.' },
  { id: 'book', title: 'Online booking', text: 'A customer picks a service and a time on your site. It lands on your calendar.' },
  { id: 'follow', title: 'Follow-up that does not forget', text: 'An estimate that went quiet gets a message, then another one, until there is a yes or a no.' },
  { id: 'money', title: 'Estimates and invoices', text: 'Sent from the same place where you talked, so nothing has to be looked up.' },
  { id: 'report', title: 'Which ad brought the job', text: 'Every request remembers where it came from. That is where our weekly report starts.' },
];

/** Что делаем мы, чтобы клиенту не пришлось разбираться в системе. */
export const MOSCO_WE_DO = [
  'Connect your phone number, site, ads, Yelp and social pages',
  'Set up the steps a request goes through in your company',
  'Write the texts your customers get, so they sound like you',
  'Show your people the few buttons they need',
  'Check every week that nothing is stuck, and fix what is',
];

/** Кейсы, где Mosco уже стоит. Номера из constants.ts. */
export const MOSCO_CASES = ['13', '07', '04', '14'];
