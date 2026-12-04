/*
  Связь страницы /book с записью Mosco. Имена и формы ответов — из инструкции
  https://mosco-api-production.up.railway.app/static/booking/kit/llms.txt

  Страница рисует только выбор темы и времени. Имя, телефон, код из SMS,
  согласие и сама запись живут в блоке Mosco (рамка), страница их не видит.
  Ключ публичный: он стоит в коде страницы и читает только то, что видит любой
  посетитель. Настоящий ключ работает лишь на сайтах из списка в кабинете
  Mosco, поэтому на тестовых адресах берётся проверочный: он ничего не
  записывает и не шлёт SMS, код в нём всегда 123456.
*/
import { BUSINESS } from '../../config/business';

export interface Service {
  id: number;
  name: string;
  description: string;
  minutes: number;
  price_from: number | null;
  price_to: number | null;
  request_only: boolean;
}

export interface Catalog {
  company: { name: string; phone: string };
  services: Service[];
  locations: { id: number; name: string; city: string; timezone: string }[];
  days_ahead: number;
  requests: boolean;
}

export interface Times {
  timezone: string;
  days: { date: string; times: { start: string; local: string }[] }[];
}

export interface Choice {
  service?: number;
  location?: number;
  start?: string | null;
  request?: boolean;
}

export interface Booking {
  update(choice: Choice): Booking;
  on(name: string, heard: (detail: Record<string, unknown>) => void): Booking;
  destroy(): void;
}

export interface MoscoApi {
  catalog(): Promise<Catalog>;
  times(ask: { service: number; location: number }): Promise<Times>;
  confirm(element: HTMLElement): Booking;
}

declare global {
  interface Window {
    Mosco?: (key: string, options: { version: string }) => MoscoApi;
  }
}

const VERSION = '2026-12-04';
const TEST_KEY = 'wk_test_booking';

const bookingKey = (): string =>
  /(^|\.)castells\.media$/.test(window.location.hostname) ? BUSINESS.booking.key : TEST_KEY;

let loading: Promise<void> | null = null;

/** Скрипт Mosco грузится один раз за визит; неудача не запоминается. */
function loadScript(): Promise<void> {
  if (window.Mosco) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = BUSINESS.booking.script;
    tag.onload = () => (window.Mosco ? resolve() : reject(new Error('booking script')));
    tag.onerror = () => {
      tag.remove();
      reject(new Error('booking script'));
    };
    document.head.appendChild(tag);
  }).catch((error) => {
    loading = null;
    throw error;
  });
  return loading;
}

export async function openMosco(): Promise<MoscoApi> {
  await loadScript();
  return window.Mosco!(bookingKey(), { version: VERSION });
}
