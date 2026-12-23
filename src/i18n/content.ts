// Teksty sekcji. Polski jest główny; angielski to osobna wersja, nie tłumaczenie słowo w słowo.
// {email}, {price}, {duration} są podmieniane wartościami z src/config/site.ts (ZAŚLEPKI).

export const content = {
  pl: {
    work: {
      bigWord: 'Prace',
      title: 'Realizacje',
      luklog: {
        client: 'Luklog sp. z o.o. · firma transportowa',
        title: 'Strona firmy transportowej Luklog',
        text: 'Zrobiłem cały projekt: od makiety, przez wygląd, po działającą stronę. Wersja polska i angielska.',
        role: 'Projekt i wykonanie w całości',
        link: 'Zobacz luklog.pl',
        altDesktop: 'Strona główna luklog.pl na komputerze',
        altMobile: 'Strona główna luklog.pl na telefonie',
        newTab: '(otwiera się w nowej karcie)',
      },
      conceptsTitle: 'Koncepcje',
      conceptsLead: 'Tak mogłaby wyglądać strona w innych branżach. Nazwy firm i treści są wymyślone.',
      conceptTag: 'Koncepcja',
      dental: {
        kind: 'Gabinet stomatologiczny',
        caption: 'Najważniejsze od razu widać: godziny przyjęć, telefon i przycisk zapisu na wizytę.',
      },
      factory: {
        kind: 'Mała firma produkcyjna',
        caption: 'Klient od razu widzi, co firma robi, i wysyła zapytanie ze zdjęciem lub wymiarami.',
      },
    },

    services: {
      title: 'Co Państwo dostają',
      items: [
        {
          name: 'Projekt',
          text: 'Najpierw pokazuję, jak strona będzie wyglądać na telefonie i na komputerze. Uwagi wprowadzam, zanim zacznę ją budować.',
        },
        {
          name: 'Wykonanie',
          text: 'Buduję stronę sam, od początku do końca. Szybko się otwiera, dobrze wygląda na każdym telefonie, a wiadomości z formularza naprawdę docierają.',
        },
        {
          name: 'SEO',
          text: 'Ustawiam stronę tak, żeby Google dobrze ją rozumiał: tytuły, opisy, adresy podstron, szybkość. Pierwszego miejsca w wynikach nie obiecuję, bo nikt nie może tego uczciwie obiecać.',
        },
        {
          name: 'Wsparcie',
          text: 'Po uruchomieniu nie zostają Państwo sami. Jeśli coś przestanie działać albo trzeba poprawić tekst, wystarczy napisać.',
        },
      ],
      support: {
        title: 'Gdzie kończy się bezpłatne wsparcie',
        freeLabel: 'Bezpłatnie przez 2 miesiące od uruchomienia',
        free: ['Poprawa błędów na stronie', 'Drobne zmiany tekstu'],
        paidLabel: 'Płatnie, po wcześniejszej wycenie',
        paid: ['Nowe podstrony i funkcje', 'Zmiany wyglądu', 'Opieka nad stroną po 2 miesiącach'],
      },
    },

    process: {
      bigWord: 'Krok po kroku',
      title: 'Jak pracuję',
      fromLabel: 'Od Państwa',
      getLabel: 'Państwo dostają',
      steps: [
        {
          name: 'Przegląd obecnej strony',
          from: 'Adres obecnej strony, jeśli jest, i kilka zdań o firmie.',
          get: 'Bezpłatne omówienie: co działa, co przeszkadza klientom i co warto zmienić.',
        },
        {
          name: 'Makieta',
          from: 'Teksty, zdjęcia i logo, które Państwo mają, oraz uwagi do makiety.',
          get: 'Wygląd strony na telefonie i komputerze, zanim zacznę ją budować.',
        },
        {
          name: 'Budowa',
          from: 'Odpowiedzi na moje pytania, jeśli się pojawią.',
          get: 'Działającą stronę do obejrzenia pod roboczym adresem.',
        },
        {
          name: 'Uruchomienie',
          from: 'Dostęp do domeny. Jeśli jej nie ma, pomogę ją założyć.',
          get: 'Stronę pod Państwa adresem, zgłoszoną do Google, z działającym formularzem.',
        },
        {
          name: 'Wsparcie',
          from: 'Wiadomość, gdy coś trzeba poprawić.',
          get: '2 miesiące bezpłatnych poprawek błędów i drobnych zmian tekstu.',
        },
      ],
    },

    about: {
      title: 'O mnie',
      hello: 'Dzień dobry, jestem Maksim.',
      statement: 'Od ponad 5 lat programuję, głównie tę część, której nie widać.',
      paragraphs: [
        'Dlatego na Państwa stronie dobrze działa też to, co dzieje się w tle: formularz dostarcza wiadomości, strona szybko się otwiera, a połączenia z innymi usługami, na przykład z kalendarzem rezerwacji, nie psują się po tygodniu.',
        'Pracuję sam, więc rozmawiają Państwo bezpośrednio z osobą, która projektuje i buduje stronę. Działalność prowadzę w Warszawie od czerwca 2026 roku.',
      ],
      facts: [
        ['Ponad 5 lat', 'w programowaniu'],
        ['Od 3 czerwca 2026', 'własna działalność'],
        ['Warszawa', 'tu pracuję'],
      ],
      photoLabel: 'Zdjęcie',
      photoAlt: 'Maksim Shumak',
    },

    pricing: {
      title: 'Cena',
      priceLabel: 'Strona dla małej firmy',
      price: 'od {price} zł',
      durationLabel: 'Czas realizacji',
      duration: '{duration} tygodni',
      text: 'Dokładna cena zależy od liczby podstron i funkcji. Podaję ją po bezpłatnym przeglądzie, przed rozpoczęciem pracy.',
      included: '2 miesiące bezpłatnego wsparcia po uruchomieniu są w cenie.',
      cta: 'Zapytaj o wycenę',
    },

    contact: {
      title: 'Bezpłatny przegląd strony',
      lead: 'Proszę napisać kilka słów o firmie i podać adres obecnej strony. Odpowiem osobiście, z konkretnymi uwagami, co warto poprawić.',
      emailLabel: 'Wolą Państwo bez formularza? Proszę napisać na:',
      fields: {
        name: 'Imię',
        contact: 'E-mail lub telefon',
        website: 'Adres obecnej strony',
        optional: '(opcjonalnie)',
        websitePlaceholder: 'np. mojafirma.pl',
        message: 'Wiadomość',
        messagePlaceholder: 'Czym zajmuje się firma i co chcieliby Państwo zmienić?',
        honeypot: 'Proszę zostawić to pole puste',
      },
      submit: 'Wyślij prośbę o przegląd',
      rodo: 'Administratorem danych jest Maksim Shumak (JDG). Dane z formularza wykorzystam wyłącznie, aby odpowiedzieć na wiadomość.',
      rodoLink: 'Polityka prywatności',
      states: {
        sending: 'Wysyłanie…',
        success: 'Dziękuję! Wiadomość dotarła. Odpowiem na podany kontakt.',
        error: 'Nie udało się wysłać wiadomości. Proszę spróbować ponownie albo napisać na {email}.',
        test: 'Tryb testowy: formularz nie jest jeszcze podłączony, więc wiadomość NIE została wysłana. Proszę napisać na {email}.',
      },
      errors: {
        name: 'Proszę podać imię.',
        contact: 'Proszę podać e-mail lub numer telefonu.',
        contactInvalid: 'To nie wygląda na poprawny e-mail ani numer telefonu.',
        message: 'Proszę napisać kilka słów.',
      },
    },

    footer: {
      privacy: 'Polityka prywatności',
      top: 'Do góry',
    },

    placeholder: 'Zaślepka',
  },

  en: {
    work: {
      bigWord: 'Work',
      title: 'Selected work',
      luklog: {
        client: 'Luklog sp. z o.o. · transport company',
        title: 'Website for the transport company Luklog',
        text: 'I did the whole project myself: the layout, the look and the finished, working site. In Polish and English.',
        role: 'Design and development, start to finish',
        link: 'Visit luklog.pl',
        altDesktop: 'The luklog.pl home page on a computer',
        altMobile: 'The luklog.pl home page on a phone',
        newTab: '(opens in a new tab)',
      },
      conceptsTitle: 'Concepts',
      conceptsLead: 'What a website could look like in other trades. The business names and texts are made up.',
      conceptTag: 'Concept',
      dental: {
        kind: 'Dental practice',
        caption: 'What patients look for comes first: opening hours, phone number and a button to book a visit.',
      },
      factory: {
        kind: 'Small manufacturer',
        caption: 'Visitors see straight away what the company makes and can send an enquiry with a photo or measurements.',
      },
    },

    services: {
      title: 'What you get',
      items: [
        {
          name: 'Design',
          text: 'First I show you how the site will look on a phone and on a computer. Your feedback goes in before I start building.',
        },
        {
          name: 'Development',
          text: 'I build the site myself, from start to finish. It opens quickly, works on any phone, and messages from the contact form actually arrive.',
        },
        {
          name: 'SEO',
          text: 'I set the site up so Google can understand it: page titles, descriptions, clean addresses and speed. I won’t promise you the top spot — nobody honestly can.',
        },
        {
          name: 'Support',
          text: 'You’re not left on your own after launch. If something breaks or a text needs fixing, just send me a message.',
        },
      ],
      support: {
        title: 'Where free support ends',
        freeLabel: 'Free for 2 months after launch',
        free: ['Fixing bugs on the site', 'Small text changes'],
        paidLabel: 'Paid, quoted in advance',
        paid: ['New pages and features', 'Design changes', 'Looking after the site after 2 months'],
      },
    },

    process: {
      bigWord: 'Step by step',
      title: 'How I work',
      fromLabel: 'What I need from you',
      getLabel: 'What you get',
      steps: [
        {
          name: 'Review of your current site',
          from: 'The address of your current site, if you have one, and a few words about your business.',
          get: 'A free review: what works, what gets in your customers’ way and what is worth changing.',
        },
        {
          name: 'Layout',
          from: 'Any texts, photos and logo you already have, plus your comments on the layout.',
          get: 'A preview of the site on a phone and a computer before I start building it.',
        },
        {
          name: 'Build',
          from: 'Answers to my questions, if any come up.',
          get: 'A working site you can try out at a temporary address.',
        },
        {
          name: 'Launch',
          from: 'Access to your domain. If you don’t have one yet, I’ll help you set it up.',
          get: 'The site live at your own address, submitted to Google, with a working contact form.',
        },
        {
          name: 'Support',
          from: 'A message when something needs fixing.',
          get: '2 months of free bug fixes and small text changes.',
        },
      ],
    },

    about: {
      title: 'About me',
      hello: 'Hi, I’m Maksim.',
      statement: 'For more than 5 years I’ve been writing software — mostly the part nobody sees.',
      paragraphs: [
        'That’s why the behind-the-scenes part of your site works too: the form delivers messages, pages load fast, and connections to other services, such as a booking calendar, don’t quietly break a week later.',
        'I work on my own, so you talk directly to the person who designs and builds your site. My business is based in Warsaw and has been running since June 2026.',
      ],
      facts: [
        ['5+ years', 'writing software'],
        ['Since 3 June 2026', 'running my own business'],
        ['Warsaw', 'where I work'],
      ],
      photoLabel: 'Photo',
      photoAlt: 'Maksim Shumak',
    },

    pricing: {
      title: 'Pricing',
      priceLabel: 'A website for a small business',
      price: 'from {price} PLN',
      durationLabel: 'Time to launch',
      duration: '{duration} weeks',
      text: 'The exact price depends on how many pages and features you need. You’ll get it after the free review, before any work starts.',
      included: '2 months of free support after launch are included.',
      cta: 'Ask for a quote',
    },

    contact: {
      title: 'Free website review',
      lead: 'Tell me a little about your business and send the address of your current site. I’ll reply personally with specific points on what to improve.',
      emailLabel: 'Prefer email? Write to me at:',
      fields: {
        name: 'Name',
        contact: 'Email or phone',
        website: 'Current website address',
        optional: '(optional)',
        websitePlaceholder: 'e.g. mycompany.pl',
        message: 'Message',
        messagePlaceholder: 'What does your business do, and what would you like to change?',
        honeypot: 'Please leave this field empty',
      },
      submit: 'Request a free review',
      rodo: 'Your data is controlled by Maksim Shumak (sole trader, JDG). I’ll use what you send only to reply to your message.',
      rodoLink: 'Privacy policy',
      states: {
        sending: 'Sending…',
        success: 'Thank you! Your message has arrived. I’ll get back to you using the contact you gave.',
        error: 'Your message couldn’t be sent. Please try again or write to {email}.',
        test: 'Test mode: the form isn’t connected yet, so your message was NOT sent. Please write to {email}.',
      },
      errors: {
        name: 'Please enter your name.',
        contact: 'Please enter an email address or phone number.',
        contactInvalid: 'That doesn’t look like a valid email address or phone number.',
        message: 'Please write a few words.',
      },
    },

    footer: {
      privacy: 'Privacy policy',
      top: 'Back to top',
    },

    placeholder: 'Placeholder',
  },
} as const;

export type Lang = keyof typeof content;
