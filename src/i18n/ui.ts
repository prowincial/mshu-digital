import { site } from '../config/site';

// Teksty interfejsu dla obu języków.
const messages = {
  pl: {
    nav: [
      ['Prace', '#prace'],
      ['Zakres', '#zakres'],
      ['Jak pracuję', '#proces'],
      ['O mnie', '#o-mnie'],
      ['Cena', '#cena'],
    ] as [string, string][],
    navLabel: 'Główna nawigacja',
    cta: 'Napisz do mnie',
    menu: 'Menu',
    themeToLight: 'Włącz jasny motyw',
    themeToDark: 'Włącz ciemny motyw',
    langLabel: 'Wybór języka',
    skip: 'Przejdź do treści',
    home: '/',
    hero: {
      eyebrow: 'Strony dla małych firm · Warszawa',
      title: 'Strona, która pracuje na Państwa firmę.',
      lead: 'Projektuję i buduję strony, które dobrze wyglądają na telefonie, szybko się otwierają i prowadzą klienta prosto do kontaktu.',
      button: 'Bezpłatny przegląd strony',
      note: 'Bezpłatnie i bez zobowiązań.',
      before: 'Przed',
      after: 'Po',
      sliderLabel: 'Porównanie starej i nowej strony',
      caption: 'Przykład na fikcyjnej firmie. Proszę przesunąć suwak.',
      valuetext: 'Nowa strona: {n}%',
    },
  },
  en: {
    nav: [
      ['Work', '#prace'],
      ['Services', '#zakres'],
      ['Process', '#proces'],
      ['About', '#o-mnie'],
      ['Pricing', '#cena'],
    ] as [string, string][],
    navLabel: 'Main navigation',
    cta: 'Get in touch',
    menu: 'Menu',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    langLabel: 'Language',
    skip: 'Skip to content',
    home: '/en/',
    hero: {
      eyebrow: 'Websites for small businesses · Warsaw',
      title: 'A website that works for your business.',
      lead: 'I design and build websites that look right on a phone, load fast and lead customers straight to getting in touch.',
      button: 'Free website review',
      note: 'Free, with no strings attached.',
      before: 'Before',
      after: 'After',
      sliderLabel: 'Comparison of the old and new website',
      caption: 'Example for a made-up business. Drag the slider.',
      valuetext: 'New website: {n}%',
    },
  },
};

export const ui = messages;

export type Lang = keyof typeof ui;

// Zwraca teksty dla języka; pozycja '#cena' jest pomijana, gdy cennik jest wyłączony.
export function t(lang: Lang) {
  const m = ui[lang];
  const nav = site.pricing.enabled
    ? m.nav
    : m.nav.filter(([, href]) => href !== '#cena');
  return { ...m, nav };
}
