// Jedyny plik z ustawieniami i zaślepkami strony.

export const site = {
  // Nazwa wyświetlana w serwisie
  name: 'Maksim Shumak',
  // Dane prawne (JDG)
  legal: {
    form: 'JDG',
    nip: '1133203872',
    regon: '544923746',
  },
  url: 'https://mshu-digital.maximelshumak.workers.dev', // tymczasowy adres Cloudflare; po zakupie domeny podmienić
  email: 'maksim.rabota.work@gmail.com', // adres kontaktowy na stronie
  // Ścieżka do logo, np. '/logo.svg'; null = imię tekstem
  logo: null as string | null,
  // Sekcja cennika (#cena) w nawigacji
  pricing: {
    enabled: true,
    priceFrom: 'XXXX', // ZAŚLEPKA cena od
    duration: 'X', // ZAŚLEPKA czas realizacji
  },
  photos: {
    portrait: null as string | null, // ZAŚLEPKA zdjęcie portretowe
  },
  // Dane do polityki prywatności (ZAŚLEPKI)
  privacy: {
    formProvider: 'Web3Forms', // do sprawdzenia z prawnikiem: gdzie Web3Forms przetwarza dane, umowa powierzenia
    hosting: 'Cloudflare, Inc.', // do sprawdzenia z prawnikiem: transfer danych poza EOG
    retention: '12 miesięcy', // ZAŚLEPKA — do ustalenia z prawnikiem
    retentionEn: '12 months', // ZAŚLEPKA
  },
  // Formularz kontaktowy: tryb testowy lub produkcyjny
  form: {
    endpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || 'https://api.web3forms.com/submit',
    accessKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
  },
};

// Tryb formularza: 'live' gdy podano klucz Web3Forms, inaczej 'test'
export const formMode = site.form.accessKey ? 'live' : 'test';

// Значения-заглушки; подставленные в них значения подсвечиваются на странице
export const PLACEHOLDER_VALUES = [
  'XXXX',
  'X',
  'kontakt@example.com',
  'https://example.com',
  '12 miesięcy',
  '12 months',
];

export const isPlaceholder = (v: string | null | undefined) =>
  v == null || PLACEHOLDER_VALUES.includes(v);
