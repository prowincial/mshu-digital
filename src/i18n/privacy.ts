// Polityka prywatności — SZKIC do weryfikacji przez prawnika.
// {email}, {nip}, {regon}, {formProvider}, {hosting}, {retention} są podmieniane wartościami z src/config/site.ts.

type Section = { h: string; p?: string[]; list?: string[] };
type Privacy = { title: string; draft: string; updated: string; back: string; sections: Section[] };

export const privacy: Record<'pl' | 'en', Privacy> = {
  pl: {
    title: 'Polityka prywatności',
    draft: 'Szkic do weryfikacji przez prawnika. Ten tekst nie jest jeszcze ostateczny.',
    updated: 'Wersja robocza, grudzień 2026',
    back: 'Wróć na stronę główną',
    sections: [
      {
        h: 'Kto odpowiada za Państwa dane',
        p: [
          'Administratorem danych osobowych jest Maksim Shumak, prowadzący jednoosobową działalność gospodarczą, NIP {nip}, REGON {regon}.',
          'W sprawach dotyczących danych osobowych proszę pisać na adres {email}.',
        ],
      },
      {
        h: 'Jakie dane zbieram',
        p: ['Przez formularz kontaktowy zbieram tylko to, co Państwo sami wpiszą:'],
        list: ['imię,', 'adres e-mail lub numer telefonu,', 'adres obecnej strony internetowej (jeśli Państwo go podadzą),', 'treść wiadomości.'],
      },
      {
        h: 'Po co i na jakiej podstawie',
        list: [
          'Aby odpowiedzieć na wiadomość i przygotować bezpłatny przegląd strony — na Państwa prośbę, przed ewentualnym zawarciem umowy (art. 6 ust. 1 lit. b RODO).',
          'Aby prowadzić dalszą korespondencję i ewentualnie bronić się przed roszczeniami — w ramach mojego prawnie uzasadnionego interesu (art. 6 ust. 1 lit. f RODO).',
        ],
      },
      {
        h: 'Jak długo przechowuję dane',
        p: ['Dane przechowuję przez czas potrzebny do odpowiedzi i ewentualnej współpracy, a następnie nie dłużej niż {retention} od ostatniego kontaktu.'],
      },
      {
        h: 'Komu przekazuję dane',
        p: [
          'Wiadomości z formularza są dostarczane za pośrednictwem usługi {formProvider}, a strona działa na serwerach firmy {hosting}. Te firmy przetwarzają dane wyłącznie na moje zlecenie.',
          'Nie sprzedaję danych i nie przekazuję ich w celach reklamowych.',
        ],
      },
      {
        h: 'Państwa prawa',
        p: ['Mają Państwo prawo do:'],
        list: [
          'dostępu do swoich danych i otrzymania ich kopii,',
          'sprostowania danych,',
          'usunięcia danych,',
          'ograniczenia przetwarzania,',
          'sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,',
          'przeniesienia danych,',
          'wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).',
        ],
      },
      {
        h: 'Pliki cookie i statystyki',
        p: [
          'Strona nie używa plików cookie, narzędzi reklamowych ani zewnętrznych statystyk. Czcionki są ładowane z tego samego serwera co strona.',
          'Wybrany motyw (jasny lub ciemny) zapisuje się tylko w Państwa przeglądarce, w pamięci lokalnej (localStorage), i nie jest do mnie wysyłany.',
        ],
      },
      {
        h: 'Czy podanie danych jest obowiązkowe',
        p: ['Podanie danych jest dobrowolne, ale bez imienia i kontaktu nie będę mógł odpowiedzieć na wiadomość.'],
      },
    ],
  },

  en: {
    title: 'Privacy policy',
    draft: 'Draft for legal review. This text is not final yet.',
    updated: 'Working draft, December 2026',
    back: 'Back to the home page',
    sections: [
      {
        h: 'Who is responsible for your data',
        p: [
          'Your personal data is controlled by Maksim Shumak, a sole trader (JDG), NIP {nip}, REGON {regon}.',
          'For anything related to your personal data, please write to {email}.',
        ],
      },
      {
        h: 'What data I collect',
        p: ['Through the contact form I only collect what you enter yourself:'],
        list: ['your name,', 'your email address or phone number,', 'the address of your current website (if you provide it),', 'your message.'],
      },
      {
        h: 'Why and on what legal basis',
        list: [
          'To reply to your message and prepare a free website review — at your request, before a possible contract (Art. 6(1)(b) GDPR).',
          'To continue our correspondence and, if necessary, defend against claims — based on my legitimate interest (Art. 6(1)(f) GDPR).',
        ],
      },
      {
        h: 'How long I keep your data',
        p: ['I keep your data for as long as needed to reply and, if we work together, for the duration of that work — and no longer than {retention} after our last contact.'],
      },
      {
        h: 'Who receives your data',
        p: [
          'Messages from the form are delivered through {formProvider}, and the website runs on servers provided by {hosting}. These companies process data only on my behalf.',
          'I don’t sell your data or share it for advertising.',
        ],
      },
      {
        h: 'Your rights',
        p: ['You have the right to:'],
        list: [
          'access your data and get a copy of it,',
          'have your data corrected,',
          'have your data deleted,',
          'restrict processing,',
          'object to processing based on legitimate interest,',
          'data portability,',
          'lodge a complaint with the Polish data protection authority, Prezes Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).',
        ],
      },
      {
        h: 'Cookies and analytics',
        p: [
          'This website does not use cookies, advertising tools or third-party analytics. Fonts are served from the same server as the site.',
          'Your theme choice (light or dark) is stored only in your browser’s local storage and is never sent to me.',
        ],
      },
      {
        h: 'Do you have to provide your data',
        p: ['Providing your data is voluntary, but without your name and a way to contact you I can’t reply to your message.'],
      },
    ],
  },
};
