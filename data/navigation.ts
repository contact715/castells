import { PageView } from '../types';

/*
  Разделы сайта. ОДИН источник правды для трёх меню сразу.

  Почему файл появился 24 августа 2026. На сайте было три независимых списка
  разделов, и все три говорили разное:

    шапка (человек)      — 5 пунктов: Work, Services, Prices, About, Contact
    подвал (человек)     — 7 пунктов: те же плюс Industries и Answers
    пререндер (робот)    — 8 пунктов: те же плюс Notes

  То есть поисковый робот видел на сайте восемь разделов, а живой посетитель
  пять. Ровно тот же разъезд между роботом и человеком, который уже чинили
  23 августа в другом месте (коммит e24f516).

  Разошлись они не случайно и не по невнимательности. Копия правды разъезжается
  всегда, вопрос только срока: 23 августа шапку переписали и списки совпадали,
  а 24-го появились /industries, /learn и /blog, и обновили два списка из трёх.

  Поэтому список теперь один. Добавить раздел на сайт можно только здесь, и он
  сразу появится во всех трёх меню. Убрать — так же.

  Поле header отвечает на вопрос «влезает ли в одну строку наверху».

  Замер 26 августа при ширине окна 1024 (с неё начинается настольное меню):
  строка шапки 1009 точек, занято 898, свободно 111. Один пункт стоит около 70,
  то есть восьмой влезает с запасом, а девятый уже нет.

  Прежняя редакция этого комментария утверждала обратное — «под пункты остаётся
  около 470 точек, семь занимают 453, восьмой не влезает». Число 470 я взял из
  головы, не измерив: считал ширину пунктов, а не всей строки, и не вычел логотип
  с кнопкой справа. Из-за этой ошибки академия сначала попала только в подвал.
  Замер делается по ЖИВОЙ странице, а не по прикидке.
*/

export interface Раздел {
  label: string;
  page: PageView;
  href: string;
  /** Показывать в шапке. В подвале и в разметке для робота есть всё. */
  header: boolean;
}

export const SECTIONS: Раздел[] = [
  // 4 декабря 2026: каталога услуг больше нет, в шапке только путь к разговору.
  // Остальные разделы живы, они в подвале и в разметке для робота.
  { label: 'What we take over', page: 'services', href: '/services', header: true },
  { label: 'Work', page: 'work', href: '/work', header: true },
  { label: 'Mosco', page: 'mosco', href: '/mosco', header: true },
  { label: 'Pricing', page: 'pricing', href: '/pricing', header: true },
  { label: 'About', page: 'about', href: '/about', header: true },
  { label: 'Contact', page: 'contact', href: '/contact', header: true },

  // Ниже — только подвал и разметка для робота.
  { label: 'Industries', page: 'industries', href: '/industries', header: false },
  { label: 'Learn', page: 'learn', href: '/learn', header: false },
  { label: 'Academy', page: 'academy', href: '/academy', header: false },
  { label: 'Notes', page: 'blog', href: '/blog', header: false },
  { label: 'Team', page: 'team', href: '/team', header: false },
  { label: 'Roseville', page: 'roseville', href: '/roseville-marketing-agency', header: false },
];

export const LEGAL: Раздел[] = [
  { label: 'Privacy', page: 'privacy-policy', href: '/privacy-policy', header: false },
  { label: 'Terms', page: 'terms', href: '/terms', header: false },
  { label: 'Cookies', page: 'cookie-policy', href: '/cookie-policy', header: false },
];

/** Пункты шапки. */
export const HEADER_SECTIONS = SECTIONS.filter((р) => р.header);
