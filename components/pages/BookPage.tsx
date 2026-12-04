import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BUSINESS } from '../../config/business';
import { event } from '../../lib/analytics';
import { cn } from '../../lib/utils';
import { useLightOnly } from '../../lib/hooks/useLightOnly';
import { openMosco, type Booking, type Catalog, type MoscoApi, type Service } from '../../lib/booking/mosco';
import {
  clockLine, companyMoment, dayOf, dayWords, longMoment, partsOfDay, placeOf, sameClock, shortMoment, timeOf,
  visitorDays, visitorZone, weekWords, type Day,
} from '../../lib/booking/clock';
import CookieConsent from '../ui/CookieConsent';

/*
  Страница записи на звонок: castells.media/book. Рисунок, утверждённый
  владельцем 4 декабря 2026: Figma 0YGFIus64cMJ7OL8yij83q, 1085:659 (MD-2024).

  Страница рисует темы, дни и время. Имя, телефон, код из SMS, согласие и саму
  запись делает блок Mosco. Отсюда правила:
    — поверх блока не лежит ничего (шапка и полоса про cookies в потоке);
    — «записаны» говорим только по событию booked, до него «почти записаны»;
    — имя, телефон и заметки сюда не попадают, в аналитику уходит одно слово.
*/

type Stage = 'pick' | 'confirm' | 'request' | 'booked' | 'requested' | 'window' | 'failed';
type Trouble = 'closed' | 'failed';
interface Free { zone: string; starts: string[]; readAt: number }

const SLOW_MS = 8000;             // после этого рядом с серыми полосами появляется запасной путь
const STALE_MS = 5 * 60 * 1000;   // вернулись на вкладку позже — время перечитывается

const PHONE = '(916) 619-6006';
const CARD = 'rounded-card bg-white px-4 py-5 lg:p-8';
const CARD_TITLE = 'font-display text-[1.375rem] leading-[1.36] font-semibold text-[#1a1a1a]';
const SMALL_LINK = 'min-h-11 px-2 -mr-2 text-[0.9375rem] font-semibold text-accent-text hover:underline underline-offset-2';
const FOCUS = 'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-text';
const PLAIN = cn('flex min-h-11 items-center justify-center rounded-lg border border-[#dadada] bg-white px-4 text-sm font-semibold text-[#1a1a1a] hover:border-[#1a1a1a]', FOCUS);
const MAIN = cn('flex min-h-12 w-full items-center justify-center rounded-lg bg-[#1a1a1a] px-4 py-2 text-center text-base font-semibold text-white hover:bg-black', FOCUS);

const isFree = (one: Service) => one.price_from === 0 && !one.price_to;
const troubleOf = (error: unknown): Trouble => ((error as { code?: string })?.code === 'closed' ? 'closed' : 'failed');

const CallLink = () => (
  <a href={`tel:${BUSINESS.phone}`} className="whitespace-nowrap text-accent-text underline underline-offset-2">{PHONE}</a>
);

/** Когда записаться здесь нельзя: другая страница, телефон, WhatsApp. */
const OtherWay: React.FC<{ words: string; page?: boolean; onRequest?: () => void; onAgain?: () => void }> = ({ words, page, onRequest, onAgain }) => (
  <section className={CARD}>
    <p className="text-base leading-6 text-[#1a1a1a]" role="status">{words}</p>
    <div className="mt-3 flex flex-col gap-3">
      {onRequest && <button type="button" onClick={onRequest} className={MAIN}>Leave a request</button>}
      {page && <a href={BUSINESS.booking.page} className={MAIN}>Book on our other page</a>}
      <div className="flex flex-wrap gap-2">
        <a href={`tel:${BUSINESS.phone}`} className={cn(PLAIN, 'flex-[2]')}>Call {PHONE}</a>
        <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className={cn(PLAIN, 'flex-1')}>WhatsApp</a>
      </div>
      {onAgain && <button type="button" onClick={onAgain} className={cn(SMALL_LINK, 'self-start px-0')}>Try again</button>}
    </div>
  </section>
);

const Bone: React.FC<{ className: string }> = ({ className }) => (
  <div className={cn('rounded-lg bg-[#e3e7e6] motion-safe:animate-pulse', className)} />
);

/** Выбранное одной строкой: что, подробности, «Change». */
const Chosen: React.FC<{ title: string; note?: string; change?: string; onChange?: () => void; className?: string }> = ({ title, note, change, onChange, className }) => (
  <div className={cn('flex items-center justify-between gap-3 py-3', className)}>
    <div className="min-w-0">
      <p className="text-base leading-[1.375] font-semibold text-[#1a1a1a] wrap-anywhere">{title}</p>
      {note && <p className="text-sm leading-5 text-[#4d5150]">{note}</p>}
    </div>
    {onChange && <button type="button" onClick={onChange} aria-label={change} className={cn(SMALL_LINK, 'shrink-0', FOCUS)}>Change</button>}
  </div>
);

const BookPage: React.FC = () => {
  useLightOnly();

  const zone = useMemo(visitorZone, []);
  const [stage, setStage] = useState<Stage>('pick');
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [trouble, setTrouble] = useState<Trouble>('failed');
  const [slow, setSlow] = useState(false);
  const [service, setService] = useState<number | null>(null);
  const [listOpen, setListOpen] = useState(false);     // на телефоне темы свёрнуты в строку
  const [free, setFree] = useState<Free | null>(null);
  const [timesFailed, setTimesFailed] = useState(false);
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState<string | null>(null);
  const [start, setStart] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [opened, setOpened] = useState(false);         // блок Mosco открылся
  const [lost, setLost] = useState<string | null>(null); // время, которое не записалось и стало заявкой

  const box = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const mosco = useRef<MoscoApi | null>(null);
  const booking = useRef<Booking | null>(null);
  const asked = useRef(0);                             // рисуется только ответ на последний вопрос
  const now = useRef({ stage, service, start, free });
  now.current = { stage, service, start, free };

  const topics = useMemo(() => {
    const all = catalog?.services ?? [];
    const without = all.filter(isFree);
    return without.length ? without : all;
  }, [catalog]);
  const topic = topics.find((one) => one.id === service) ?? null;
  const place = catalog?.locations[0] ?? null;
  const companyZone = free?.zone || place?.timezone || 'America/Los_Angeles';

  const days = useMemo<Day[] | null>(
    () => (free && catalog ? visitorDays(free.starts, catalog.days_ahead, zone, free.readAt) : null),
    [free, catalog, zone]
  );

  /** Новое состояние: страница с начала, и программа чтения слышит заголовок. */
  const go = useCallback((next: Stage) => {
    setStage(next);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      title.current?.focus({ preventScroll: true });
    });
  }, []);

  const showWeekOf = useCallback((list: Day[], wanted: string | null) => {
    const index = Math.max(0, list.findIndex((one) => (wanted ? one.day === wanted : one.times.length > 0)));
    setWeek(Math.floor(index / 7));
    setDay(list[index]?.times.length ? list[index].day : null);
  }, []);

  const readTimes = useCallback(async (serviceId: number, locationId: number, daysAhead: number, keepDay: string | null) => {
    const mine = ++asked.current;
    setTimesFailed(false);
    try {
      const answer = await mosco.current!.times({ service: serviceId, location: locationId });
      if (mine !== asked.current) return null;
      const next: Free = {
        zone: answer.timezone,
        starts: answer.days.flatMap((one) => one.times.map((slot) => slot.start)),
        readAt: Date.now(),
      };
      setFree(next);
      const list = visitorDays(next.starts, daysAhead, zone, next.readAt);
      showWeekOf(list, keepDay && list.some((one) => one.day === keepDay && one.times.length) ? keepDay : null);
      return next;
    } catch {
      if (mine === asked.current) setTimesFailed(true);
      return null;
    }
  }, [showWeekOf, zone]);

  // Блок Mosco и каталог. При уходе со страницы блок снимается, при возврате ставится заново.
  useEffect(() => {
    let gone = false;
    const timer = setTimeout(() => setSlow(true), SLOW_MS);

    (async () => {
      try {
        const api = await openMosco();
        if (gone || !box.current) return;
        mosco.current = api;
        const block = (booking.current = api.confirm(box.current));
        block.on('open', () => setOpened(true));
        block.on('window', () => { setOpened(true); setStage('window'); });
        block.on('failed', () => { setTrouble('failed'); go('failed'); });
        block.on('change', ({ what }) => {
          if (what === 'service') setListOpen(true);
          go('pick');
        });
        block.on('unavailable', ({ reason }) => {
          const { start: taken, service: chosen } = now.current;
          setNotice(reason === 'time' && taken
            ? `Somebody has just taken ${timeOf(Date.parse(taken), zone)}. Pick another time: your details are kept, and you won't need a second code.`
            : 'This can not be booked right now. Pick another time, or call us.');
          setStart(null);
          go('pick');
          const spot = catalogNow.current?.locations[0];
          if (chosen && spot) {
            void readTimes(chosen, spot.id, catalogNow.current!.days_ahead, taken ? dayOf(Date.parse(taken), zone) : null);
          }
        });
        block.on('booked', ({ start: at }) => {
          if (typeof at === 'string') setStart(at);
          event({ action: 'booked', category: 'Booking' });
          go('booked');
        });
        block.on('requested', () => {
          setLost(now.current.stage === 'confirm' ? now.current.start : null);
          setStart(null);
          event({ action: 'requested', category: 'Booking' });
          go('requested');
        });

        const answer = await api.catalog();
        if (gone) return;
        if (!answer.services.length || !answer.locations.length) throw Object.assign(new Error('nothing to book'), { code: 'closed' });
        catalogNow.current = answer;
        setCatalog(answer);
      } catch (error) {
        if (gone) return;
        setTrouble(troubleOf(error));
        setStage('failed');
      } finally {
        clearTimeout(timer);
        if (!gone) setSlow(false);
      }
    })();

    return () => {
      gone = true;
      clearTimeout(timer);
      asked.current += 1;
      booking.current?.destroy();
      booking.current = null;
    };
  }, [go, readTimes, zone]);

  const catalogNow = useRef<Catalog | null>(null);

  const choose = useCallback(async (one: Service) => {
    const { start: kept, stage: was } = now.current;
    setService(one.id);
    setNotice('');
    const spot = catalogNow.current!.locations[0];
    if (one.request_only) {
      setStart(null);
      booking.current?.update({ service: one.id, location: spot.id, start: null, request: true });
      if (was !== 'pick') go('request');
      return;
    }
    setFree(null);
    const next = await readTimes(one.id, spot.id, catalogNow.current!.days_ahead, kept ? dayOf(Date.parse(kept), zone) : null);
    if (!next) return;
    if (kept && next.starts.includes(kept)) {
      booking.current?.update({ service: one.id, location: spot.id, start: kept, request: false });
      return go('confirm');
    }
    setStart(null);
    booking.current?.update({ service: one.id, location: spot.id, start: null, request: false });
    if (kept) setNotice(`${timeOf(Date.parse(kept), zone)} does not fit this call. Pick another time: your details are kept.`);
  }, [go, readTimes, zone]);

  // Первая тема выбрана сразу: время видно без единого нажатия.
  useEffect(() => {
    if (topics.length && service === null) void choose(topics[0]);
  }, [topics, service, choose]);

  // Вкладку оставили открытой и вернулись: старое время могло уйти.
  useEffect(() => {
    const back = () => {
      const { stage: at, free: had, service: chosen } = now.current;
      const spot = catalogNow.current?.locations[0];
      if (document.hidden || at !== 'pick' || !had || !chosen || !spot || Date.now() - had.readAt < STALE_MS) return;
      void readTimes(chosen, spot.id, catalogNow.current!.days_ahead, null);
    };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, [readTimes]);

  const pickTime = (next: string) => {
    setStart(next);
    setNotice('');
    setListOpen(false);
    booking.current?.update({ service: service!, location: place!.id, start: next, request: false });
    go('confirm');
  };

  const askRequest = () => {
    setStart(null);
    booking.current?.update({ service: service!, location: place!.id, start: null, request: true });
    go('request');
  };

  const backToTimes = () => {
    booking.current?.update({ start: null, request: false });
    go('pick');
  };

  // ------------------------------------------------------------------ слова

  const at = start ? Date.parse(start) : null;
  const sameTime = at !== null && sameClock(at, zone, companyZone);
  const noTimes = !!days && days.every((one) => !one.times.length);
  const requestOnly = !!topic?.request_only;
  const shownDays = days?.slice(week * 7, week * 7 + 7) ?? [];
  const allFree = topics.length > 0 && topics.every(isFree);
  const sameLength = topics.every((one) => one.minutes === topics[0]?.minutes);
  const callNote = topic ? `${topic.minutes} min${isFree(topic) ? ', free' : ''}, video call` : '';
  const blockShown = stage === 'confirm' || stage === 'request' || stage === 'booked' || stage === 'requested' || stage === 'window';

  const [first, second] = ((): [string, string] => {
    switch (stage) {
      case 'confirm': return ['Almost booked.', at ? `${shortMoment(at, zone)}.` : 'Pick a time.'];
      case 'booked': return ["You're booked.", at ? `${shortMoment(at, zone)}.` : 'Talk soon.'];
      case 'requested': return [lost ? 'Not booked yet.' : "Let's talk.", 'We will call you.'];
      case 'failed': return ["Let's talk.", 'Call or write to us.'];
      case 'request': return ["Let's talk.", 'Leave a request.'];
      default: return ["Let's talk.", noTimes || requestOnly ? 'Leave a request.' : 'Pick a time.'];
    }
  })();

  const intro = stage === 'pick' || stage === 'confirm' || stage === 'window';

  // ------------------------------------------------------------------ части страницы

  const topicList = (
    <fieldset className="min-w-0">
      <legend className={cn(CARD_TITLE, 'mb-3 lg:mb-4')}>What is the call about?</legend>
      <div className="flex flex-col gap-0.5">
        {topics.map((one) => {
          const chosen = one.id === service;
          return (
            <label
              key={one.id}
              // Нажали пальцем или мышью — список на телефоне сворачивается; стрелками с клавиатуры его листают.
              onClick={(press) => { if (press.detail > 0) setListOpen(false); }}
              className={cn(
                'flex min-h-[3.25rem] cursor-pointer gap-3 rounded-button p-3 pt-3.5',
                'has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-text',
                chosen ? 'bg-[#e1efea]' : 'hover:bg-[#f4f6f5]'
              )}
            >
              <input
                type="radio"
                name="topic"
                checked={chosen}
                onChange={() => void choose(one)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn('size-[22px] shrink-0 rounded-full bg-white', chosen ? 'border-[7px] border-accent-text' : 'border-[1.5px] border-[#8f9291]')}
              />
              <span className="min-w-0 flex-1">
                <span className={cn('block text-base leading-6 text-[#1a1a1a] wrap-anywhere', chosen ? 'font-semibold' : 'font-medium')}>{one.name}</span>
                {chosen && one.description && <span className="mt-0.5 block text-sm leading-5 text-[#4d5150]">{one.description}</span>}
              </span>
              <span className="shrink-0 text-sm leading-6 text-[#4d5150]">{one.minutes} min</span>
            </label>
          );
        })}
      </div>
      {allFree && (
        <p className="mt-3 text-[0.9375rem] leading-5 text-[#4d5150] lg:mt-4">
          {sameLength ? `Every call is ${topics[0].minutes} minutes and free. No card, no contract.` : 'Every call is free. No card, no contract.'}
        </p>
      )}
    </fieldset>
  );

  const weekBar = days && (
    <div className="mt-3 flex items-center justify-between lg:mt-4">
      {([-1, 1] as const).map((step) => {
        const target = week + step;
        const off = target < 0 || target * 7 >= days.length;
        const button = (
          <button
            key={step}
            type="button"
            disabled={off}
            aria-label={step < 0 ? 'Earlier week' : 'Later week'}
            onClick={() => {
              setWeek(target);
              setDay(days.slice(target * 7, target * 7 + 7).find((one) => one.times.length)?.day ?? null);
            }}
            className={cn('flex size-11 items-center justify-center rounded-button text-[#1a1a1a] enabled:hover:bg-[#f4f6f5] disabled:text-[#a9adac]', FOCUS)}
          >
            {step < 0 ? <ChevronLeft className="size-5" aria-hidden="true" /> : <ChevronRight className="size-5" aria-hidden="true" />}
          </button>
        );
        return step < 0
          ? <React.Fragment key="left">{button}<p aria-live="polite" className="text-base font-semibold text-[#1a1a1a]">{weekWords(shownDays[0].day, shownDays[shownDays.length - 1].day)}</p></React.Fragment>
          : button;
      })}
    </div>
  );

  const dayStrip = (
    <div role="group" aria-label="Day" className="mt-3 grid auto-cols-[minmax(2.5rem,1fr)] grid-flow-col overflow-x-auto p-0.5 lg:mt-4 lg:gap-2">
      {shownDays.map((one) => {
        const none = !one.times.length;
        const chosen = one.day === day;
        return (
          <button
            key={one.day}
            type="button"
            disabled={none}
            aria-pressed={none ? undefined : chosen}
            aria-label={`${dayWords(one.day, { weekday: 'long', month: 'long', day: 'numeric' })}${none ? ', no free times' : ''}`}
            onClick={() => setDay(one.day)}
            className={cn(
              'flex min-h-16 flex-col items-center justify-center rounded-button',
              chosen ? 'bg-[#1a1a1a] text-white' : none ? 'text-[#6b6f6e]' : 'text-[#1a1a1a] hover:bg-[#e1efea]',
              FOCUS, 'focus-visible:-outline-offset-3'
            )}
          >
            <span className={cn('text-[0.8125rem] leading-[1.45]', chosen ? 'text-[#e6e6e6]' : none ? '' : 'text-[#666767]')}>{dayWords(one.day, { weekday: 'short' })}</span>
            <span className={cn('text-lg leading-6', none ? 'line-through' : 'font-semibold')}>{dayWords(one.day, { day: 'numeric' })}</span>
          </button>
        );
      })}
    </div>
  );

  const fullWeek = (() => {
    if (!days || shownDays.some((one) => one.times.length)) return null;
    const later = days.slice((week + 1) * 7).find((one) => one.times.length);
    const target = later ?? days.slice(0, week * 7).reverse().find((one) => one.times.length);
    if (!target) return null;
    return (
      <>
        <p className="mt-3 text-base leading-6 text-[#1a1a1a]" role="status">
          {later
            ? `This week is full. The next free time is ${longMoment(later.times[0].at, zone)} on your clock.`
            : 'This week is full, and there is nothing later yet.'}
        </p>
        <button type="button" onClick={() => showWeekOf(days, target.day)} className={cn(MAIN, 'mt-3')}>
          Show {dayWords(target.day, { month: 'long', day: 'numeric' })}
        </button>
      </>
    );
  })();

  const shownDay = shownDays.find((one) => one.day === day) ?? null;

  const when = (
    <section className={CARD} aria-labelledby="when" aria-busy={!days}>
      <h2 id="when" className={CARD_TITLE}>When suits you?</h2>
      <div role="status">
        {notice && <p className="mt-3 rounded-button bg-[#fff3e0] px-3.5 py-3.5 text-[0.9375rem] leading-[1.45] text-[#704700]">{notice}</p>}
      </div>
      {!days ? (
        <div className="mt-3 flex flex-col gap-3">
          <p className="sr-only" role="status">Loading free times</p>
          <Bone className="h-16" /><Bone className="h-12" /><Bone className="h-12" /><Bone className="h-12" />
        </div>
      ) : (
        <>
          {weekBar}
          {dayStrip}
          {fullWeek}
          {shownDay && (
            <>
              <p className="mt-3 text-[0.9375rem] leading-[1.45] text-[#4d5150] lg:mt-4">{clockLine(shownDay.times[0].at, zone, companyZone)}</p>
              {partsOfDay(shownDay, zone).map((part) => (
                <div key={part.name} role="group" aria-label={part.name} className="mt-3 lg:mt-4">
                  <h3 className="font-sans text-sm leading-5 font-semibold text-[#4d5150]">{part.name}</h3>
                  <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2 lg:mt-4">
                    {part.times.map((slot) => (
                      <button
                        key={slot.start}
                        type="button"
                        aria-pressed={slot.start === start}
                        aria-label={longMoment(slot.at, zone)}
                        onClick={() => pickTime(slot.start)}
                        className={cn(
                          'min-h-12 rounded-button border px-1 text-[0.9375rem] font-medium whitespace-nowrap',
                          slot.start === start
                            ? 'border-accent-text bg-accent-text text-white'
                            : 'border-[#8f9291] bg-white text-[#1a1a1a] hover:border-[#1a1a1a] hover:bg-[#e1efea]',
                          FOCUS
                        )}
                      >
                        {timeOf(slot.at, zone)}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </section>
  );

  const pickRight = (() => {
    if (timesFailed) {
      return (
        <OtherWay
          words="We could not load our calendar. You can still book, call or write."
          page
          onAgain={() => { const one = topic; if (one) void choose(one); }}
        />
      );
    }
    if (requestOnly) return <OtherWay words="We agree on the time of this call by phone. Leave a request and we will call you." onRequest={catalog?.requests ? askRequest : undefined} />;
    if (noTimes) {
      const open = !!catalog?.requests;
      return (
        <OtherWay
          words={`Nothing is free in the next ${catalog!.days_ahead} days. ${open ? 'Leave a request and we will call you to agree on a time.' : 'Call or write and we will find a time.'}`}
          onRequest={open ? askRequest : undefined}
        />
      );
    }
    return when;
  })();

  const summary = (
    <section className="rounded-card bg-white px-4 py-1 lg:p-8">
      <h2 className={cn(CARD_TITLE, 'hidden lg:mb-4 lg:block')}>Your call</h2>
      {topic && (
        <Chosen
          title={topic.name}
          note={callNote}
          change="Change what the call is about"
          onChange={topics.length > 1 ? () => { setListOpen(true); go('pick'); } : undefined}
        />
      )}
      {at !== null && (
        <Chosen
          className="border-t border-[#dadada]"
          title={longMoment(at, zone)}
          note={sameTime
            ? `${placeOf(companyZone)} time, the same as yours.`
            : `Your clock. The form says ${companyMoment(at, zone, companyZone)}${companyZone === 'America/Los_Angeles' ? ' Pacific' : ''}.`}
          change="Change the time"
          onChange={() => go('pick')}
        />
      )}
      <p className="mt-4 hidden text-base leading-[1.45] text-[#555] lg:block">{NOT_YET}</p>
    </section>
  );

  const next = (
    <section className={cn(CARD, 'py-4')}>
      <h2 className={CARD_TITLE}>What happens next</h2>
      <ol className="mt-4 flex flex-col gap-4">
        {NEXT.map((words, index) => (
          <li key={words} className="flex gap-3 text-base leading-6 text-[#1a1a1a]">
            <span aria-hidden="true" className="font-display font-semibold text-accent-text">{index + 1}</span>{words}
          </li>
        ))}
      </ol>
    </section>
  );

  return (
    <div className="min-h-screen bg-ivory pt-[4.75rem] pb-16 font-sans lg:pt-32">
      <div className="container mx-auto px-4 lg:px-6">
        <CookieConsent inFlow />

        <header className="lg:grid lg:grid-cols-[1fr_25.25rem] lg:items-end lg:gap-12">
          <h1 ref={title} tabIndex={-1} className="font-display leading-[1.28] text-black outline-none lg:leading-[1.11]">
            <span className="block text-[min(2.25rem,9.6vw)] lg:text-[3.25rem] xl:text-[4.5rem]">{first}</span>{' '}
            <span className="block text-[min(2.0625rem,8.8vw)] font-semibold text-accent-text italic lg:text-[3.25rem] xl:text-[4.5rem]">{second}</span>
          </h1>
          {intro && (
            <div className={cn('mt-3 text-[1.0625rem] leading-[1.5] text-[#555] lg:mt-0 lg:text-xl lg:leading-8', stage === 'confirm' && 'hidden lg:block')}>
              <p>A video call on Google Meet: tap the link we text you, no camera needed.</p>
              <p className="mt-2 text-base lg:mt-0 lg:text-xl lg:leading-8">Rather talk now? Call <CallLink />.</p>
            </div>
          )}
          {stage === 'booked' && at !== null && !sameTime && (
            <p className="mt-4 text-base leading-[1.45] text-[#555] lg:mt-0 lg:text-xl lg:leading-8">
              That is your clock. In {placeOf(companyZone)} it is {companyMoment(at, zone, companyZone)}, as in the form below.
            </p>
          )}
        </header>

        <div className={cn(
          'mt-4 grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:mt-12 lg:gap-12',
          (stage === 'pick' || stage === 'confirm' || stage === 'booked') && 'lg:grid-cols-[minmax(0,500fr)_minmax(0,684fr)]',
          (stage === 'request' || stage === 'requested' || stage === 'window' || stage === 'failed') && 'lg:max-w-[42.75rem]'
        )}>
          {stage === 'failed' && (
            <OtherWay
              words={trouble === 'closed' ? 'Online booking is closed right now. Call or write and we will find a time.' : 'We could not load our calendar. You can still book, call or write.'}
              page={trouble === 'failed'}
            />
          )}

          {stage === 'pick' && (
            <div className="min-w-0">
              {!catalog ? (
                <div className={CARD}><Bone className="h-11 lg:h-72" /></div>
              ) : (
                <>
                  <div className={cn('rounded-card bg-white px-4 py-1 lg:hidden', listOpen && 'hidden')}>
                    {topic && <Chosen title={topic.name} note={callNote} change="Change what the call is about" onChange={topics.length > 1 ? () => setListOpen(true) : undefined} />}
                  </div>
                  <div className={cn(CARD, !listOpen && 'hidden lg:block')}>{topicList}</div>
                </>
              )}
            </div>
          )}
          {stage === 'pick' && (
            <div className="flex min-w-0 flex-col gap-4">
              {slow && !catalog && <OtherWay words="This takes longer than usual. You can also book, call or write here." page />}
              {pickRight}
            </div>
          )}

          {stage === 'confirm' && <div className="min-w-0">{summary}<p className="mt-4 text-base leading-[1.45] text-[#555] lg:hidden">{NOT_YET}</p></div>}

          {/*
            Блок Mosco стоит на странице всё время и всегда на своём месте в дереве: перенос перезагрузил бы
            рамку и стёр введённое. Пока он не нужен, он свёрнут, но ширину сохраняет.
          */}
          <div className={cn('min-w-0', !blockShown && 'invisible h-0 overflow-hidden', stage === 'booked' && 'lg:order-2')} aria-hidden={!blockShown}>
            {stage === 'request' && (
              <button type="button" onClick={backToTimes} className={cn(SMALL_LINK, 'mb-2 px-0 text-base font-normal underline')}>{noTimes || requestOnly ? 'Back' : 'Back to times'}</button>
            )}
            {blockShown && !opened && (
              <div className="flex flex-col gap-3">
                <p className="sr-only" role="status">Loading the form</p>
                <Bone className="h-12" /><Bone className="h-56" /><Bone className="h-12" />
              </div>
            )}
            {/* Блоку нужно не меньше 320 пикселей: на самых узких телефонах он идёт от края до края. */}
            <div ref={box} className="max-[351px]:-mx-4" />
            {stage === 'confirm' && (
              <div className="mt-4 lg:mt-6">
                <p className="text-base leading-[1.45] text-[#555]">Stuck, or no code? Call <CallLink />.</p>
                <p className="mt-3 text-[0.9375rem] leading-[1.45] text-[#555] lg:mt-6">
                  <a href="/privacy-policy" target="_blank" rel="noopener" className="text-accent-text underline underline-offset-2">Privacy policy</a>
                  {' and '}
                  <a href="/terms" target="_blank" rel="noopener" className="text-accent-text underline underline-offset-2">Terms</a>
                </p>
              </div>
            )}
            {stage === 'requested' && (
              <p className="mt-4 text-base leading-[1.45] text-[#555]">
                {lost && `We could not book ${timeOf(Date.parse(lost), zone)} online, so that time is not held. `}
                Rather not wait? Call <CallLink />.
              </p>
            )}
          </div>

          {stage === 'booked' && <div className="min-w-0 lg:order-1">{next}</div>}
        </div>
      </div>
    </div>
  );
};

const NOT_YET = 'Not booked yet. Add your name and phone, then the code we text you.';
const NEXT = [
  'The video link is on your booking page, under "Change or cancel". We also text it, unless you asked us not to.',
  'We remind you before the call.',
  'Have your website address at hand, if you have one.',
];

export default BookPage;
