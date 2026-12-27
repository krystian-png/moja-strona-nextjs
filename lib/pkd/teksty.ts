// Wszystkie zdania widoczne dla klienta na ekranie i w PDF. Zmiana treści = zmiana tylko tego pliku.
import type { Raport, Wiersz } from './raport';

export const BLEDY: Record<string, string> = {
  ZLY_NUMER: 'Wpisz numer KRS. Ma najwyżej 10 cyfr, zera na początku możesz pominąć.',
  BRAK: 'Nie ma takiego numeru w rejestrze przedsiębiorców KRS. Sprawdź, czy wszystkie cyfry się zgadzają.',
  NIEDOSTEPNE: 'Rejestr KRS teraz nie odpowiada. Spróbuj za chwilę albo opisz nam sprawę w formularzu.',
  LIMIT: 'Za dużo zapytań w krótkim czasie. Spróbuj ponownie za kilka minut.',
};

const TERMIN = 20261231;
const liczba = (d: Date) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
export function kody(n: number): string {
  const j = n % 10, d = n % 100;
  return n === 1 ? '1 kod' : j >= 2 && j <= 4 && (d < 12 || d > 14) ? `${n} kody` : `${n} kodów`;
}
export const oplata = (dzis: Date): string => liczba(dzis) <= TERMIN
  ? 'Wniosek o wymianę starych kodów PKD na nowe złożony do 31 grudnia 2026 r. jest zwolniony z opłaty sądowej.'
  : 'Zwolnienie z opłaty sądowej obejmowało wnioski złożone do 31 grudnia 2026 r. Teraz wniosek o zmianę kodów PKD podlega opłacie.';

export type Uwaga = { symbol: string; nazwa: string; tresc: string; inne: string };
export type WierszTabeli = { bylo: string; byloNazwa: string; jest: string; jestNazwa: string };
export type Podsumowanie = {
  tytul: string; ekran: string[]; rada: string; coDalej: string[];
  kolumny: [string, string]; tabela: WierszTabeli[]; uwagi: Uwaga[];
  przycisk: string | null; pdf: boolean;
};

const zdanie = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
function inneKody(lista: { symbol: string }[]): string {
  if (!lista.length) return '';
  const s = lista.slice(0, 6).map((k) => k.symbol).join(', ');
  return lista.length > 6 ? `${s} i ${lista.length - 6} innych` : s;
}
// System „wybiera” kod o tym samym numerze i nazwie: dla spółki nic się nie zmienia, więc bez ostrzeżenia.
const tenSamKod = (w: Wiersz) => w.po?.symbol === w.symbol && w.po.nazwa.toLowerCase() === w.opis.toLowerCase();
const naLicznik = (n: number) => (n ? kody(n) : 'brak');
function uwaga(w: Wiersz, poZmianie: boolean): Uwaga | null {
  const u = { symbol: w.symbol, nazwa: zdanie(w.opis), inne: inneKody(w.inne) };
  const numer = w.pulapka && w.symbol.split('.').length === 3 ? ` Numer ${w.symbol} oznacza teraz co innego: „${w.pulapka}”.` : '';
  if (w.skutek === 'WYKRESLENIE') return { ...u, tresc: poZmianie
    ? 'System wykreślił ten kod i nie wpisał nic w jego miejsce. Jeśli spółka prowadzi tę działalność, trzeba dopisać właściwy kod.' + numer
    : 'System wykreśli ten kod i nie wpisze nic w jego miejsce. Jeśli spółka prowadzi tę działalność, trzeba wskazać właściwy kod.' + numer };
  if (w.skutek === 'WYBOR_SYSTEMU' && w.po && !tenSamKod(w)) return { ...u, tresc:
    `Dawny zakres tego kodu podzielono między kilka nowych. System ${poZmianie ? 'wybrał' : 'wybierze'} ${w.po.symbol} („${w.po.nazwa}”). Sprawdź, czy to opisuje działalność spółki.` + numer };
  if (w.skutek === 'DO_SPRAWDZENIA') return { ...u, tresc: w.klasyfikacja === 'STARSZA'
    ? 'Ten kod pochodzi z klasyfikacji starszej niż PKD 2007. Klucz GUS go nie obejmuje, więc trzeba go ocenić ręcznie.'
    : 'Z danych rejestru nie wynika, według której klasyfikacji wpisano ten kod. Trzeba go ocenić ręcznie.' };
  return null;
}
const jest = (x: Uwaga | null): x is Uwaga => x !== null;

export function podsumuj(r: Raport, dzis: Date): Podsumowanie {
  const l = r.licznik;
  const wiersz = (w: Wiersz): WierszTabeli => w.skutek === 'JUZ_2025'
    ? { bylo: w.symbol, byloNazwa: zdanie(w.opis), jest: 'bez zmian', jestNazwa: 'to już aktualny kod PKD 2025' }
    : { bylo: w.symbol, byloNazwa: zdanie(w.opis), jest: w.po?.symbol ?? (w.skutek === 'WYKRESLENIE' ? 'wykreślenie' : 'do ustalenia'), jestNazwa: w.po?.nazwa ?? '' };
  const glowneNajpierw = [...r.wiersze].sort((a, b) => Number(b.przewazajaca) - Number(a.przewazajaca));
  const baza = { kolumny: ['Teraz w KRS', 'Po zmianie przez system'] as [string, string], tabela: glowneNajpierw.map(wiersz),
    uwagi: glowneNajpierw.map((w) => uwaga(w, false)).filter(jest), przycisk: (r.stan === 'PROGNOZA' && !glowneNajpierw.some((w) => uwaga(w, false)) ? null : 'Zleć zmianę kodów PKD') as string | null, pdf: true };
  const doOceny = baza.uwagi.length - l.WYKRESLENIE - l.DO_SPRAWDZENIA;
  const wynik = `Dziś w KRS: ${kody(r.wiersze.length)}. Po zmianie: ${kody(r.kodyPo.length)}. Do wykreślenia: ${naLicznik(l.WYKRESLENIE)}. Do sprawdzenia: ${naLicznik(doOceny)}.`;

  if (r.stan === 'WYKRESLONY') return { ...baza, tytul: 'Ten podmiot jest wykreślony z KRS', ekran: ['Automatyczna zmiana kodów PKD go nie dotyczy.'], rada: '', coDalej: [], tabela: [], uwagi: [], przycisk: null, pdf: false };
  if (r.stan === 'BRAK_PKD') return { ...baza, tytul: 'W odpisie z KRS nie ma kodów PKD', ekran: ['Rejestr nie pokazuje przedmiotu działalności tego podmiotu według PKD.'], rada: '', coDalej: [], tabela: [], uwagi: [], przycisk: null, pdf: false };

  if (r.stan === 'PROGNOZA') {
    const problem = baza.uwagi.length > 0;
    return { ...baza, tytul: 'Spółka ma w KRS stare kody PKD',
      ekran: ['System jeszcze ich nie zmienił.', wynik],
      rada: problem ? 'Sprawdź kody, zanim zmieni je system. Jeśli któryś nie pasuje do działalności spółki, warto wcześniej złożyć własny wniosek.' : 'Możesz poczekać. System sam wpisze nowe odpowiedniki tych kodów.',
      coDalej: problem
        ? ['Porównaj kody z punktu „Na co uważać” z tym, czym spółka faktycznie się zajmuje.', 'Jeśli któryś nie pasuje, wybierz właściwy kod PKD 2025 i sprawdź, czy mieści się w umowie spółki.', 'Złóż wniosek o zmianę wpisu w KRS. ' + oplata(dzis)]
        : ['Sprawdź, czy kody z tabeli nadal opisują działalność spółki.', 'Jeśli tak, nie musisz składać wniosku w związku z przejściem na PKD 2025.'] };
  }
  // Stare kody mają w PKD 2025 ten sam numer i tę samą nazwę: nie ma czego wybierać.
  if (r.stan === 'MIESZANY' && r.wiersze.every((w) => w.skutek === 'JUZ_2025' || tenSamKod(w))) return { ...baza,
    kolumny: ['Teraz w KRS', 'Odpowiednik w PKD 2025'], tytul: 'Spółka ma w KRS stare i nowe kody PKD',
    ekran: [`Nowych kodów: ${l.JUZ_2025}. Starych: ${r.wiersze.length - l.JUZ_2025}.`, 'Stare kody mają w PKD 2025 te same numery i nazwy.'],
    rada: 'Nie musisz wybierać nowych kodów.', przycisk: null,
    coDalej: ['Sprawdź, czy kody z tabeli opisują działalność spółki.', 'Sprawdź odpis z KRS po automatycznej wymianie. Przepis nie mówi wprost, co system zrobi ze spółką, która zmieniła tylko część kodów.'] };
  if (r.stan === 'MIESZANY') return { ...baza, kolumny: ['Teraz w KRS', 'Wskazuje klucz GUS'], tytul: 'Spółka ma w KRS stare i nowe kody PKD',
    ekran: [`Nowych kodów: ${l.JUZ_2025}. Starych: ${r.wiersze.length - l.JUZ_2025}.`, 'Zmiana kodów nie jest dokończona.'],
    rada: 'Warto dokończyć zmianę samodzielnie. Przepis o automatycznej zmianie nie mówi wprost, co system zrobi ze spółką, która zmieniła tylko część kodów.',
    coDalej: ['Wybierz kody PKD 2025 w miejsce starych. Tabela pokazuje, co wskazuje klucz GUS.', 'Sprawdź, czy nowe kody mieszczą się w umowie spółki.', 'Złóż wniosek o zmianę wpisu w KRS. ' + oplata(dzis)] };
  if (r.stan === 'NIEROZSTRZYGNIETY') return { ...baza, tytul: 'Części kodów nie da się sprawdzić automatycznie',
    ekran: [`Do ręcznego sprawdzenia: ${l.DO_SPRAWDZENIA} z ${r.wiersze.length}.`], rada: 'Kody spółki trzeba ocenić ręcznie.',
    coDalej: ['Ustal, czym spółka faktycznie się zajmuje, i dobierz kody PKD 2025.', 'Sprawdź, czy nowe kody mieszczą się w umowie spółki.', 'Złóż wniosek o zmianę wpisu w KRS. ' + oplata(dzis)] };

  // PO_ZMIANIE
  const z = r.zmiana;
  const przyZmianie = new Set(z?.jest.map((k) => k.symbol));
  const obecne = glowneNajpierw.map((w) => ({ bylo: '–', byloNazwa: przyZmianie.has(w.symbol) ? 'kod dodany przy tej zmianie' : 'kod z innego wpisu', jest: w.symbol, jestNazwa: zdanie(w.opis) }));
  if (z?.tryb === 'AUTOMAT') {
    const uwagi = z.dawne.map((w) => uwaga(w, true)).filter(jest);
    const wykr = z.dawne.filter((w) => w.skutek === 'WYKRESLENIE').length;
    const nastepcy = new Set(z.bylo.map((k) => k.nastepca));
    return { ...baza, kolumny: ['Było', 'Jest'], tytul: `System zmienił kody PKD spółki ${z.dataWpisu} r.`,
      ekran: [`Było: ${kody(z.bylo.length)}. Jest: ${kody(r.wiersze.length)}. Wykreślono: ${naLicznik(wykr)}. Do sprawdzenia: ${naLicznik(uwagi.length - wykr)}.`],
      rada: uwagi.length ? 'Sprawdź kody, które system wykreślił albo wybrał za spółkę.' : 'W samej zmianie nie widać problemu.',
      tabela: [...z.bylo.map((k) => ({ bylo: k.symbol, byloNazwa: zdanie(k.nazwa), jest: k.nastepca ?? 'wykreślony', jestNazwa: zdanie(z.jest.find((x) => x.symbol === k.nastepca)?.nazwa ?? '') })),
        ...obecne.filter((x) => !nastepcy.has(x.jest))],
      uwagi, przycisk: uwagi.length ? 'Zleć poprawienie kodów PKD' : null,
      coDalej: uwagi.length
        ? ['Porównaj kody z punktu „Na co uważać” z tym, czym spółka faktycznie się zajmuje.', 'Jeśli czegoś brakuje albo kod nie pasuje, wybierz właściwy i sprawdź, czy mieści się w umowie spółki.', 'Złóż wniosek o zmianę wpisu w KRS. ' + oplata(dzis)]
        : ['Sprawdź, czy kody z tabeli opisują działalność spółki.'] };
  }
  return { ...baza, kolumny: z ? ['Było', 'Jest'] : ['Teraz w KRS', 'Stan'], tytul: 'Spółka ma już w KRS kody PKD 2025',
    ekran: [z ? `Zmieniono je na wniosek, wpisem z ${z.dataWpisu} r.` : 'Wszystkie kody wpisano według nowej klasyfikacji.'],
    rada: 'W związku z przejściem na PKD 2025 nie musisz już nic robić.',
    tabela: z ? [...z.bylo.map((k) => ({ bylo: k.symbol, byloNazwa: zdanie(k.nazwa), jest: k.nastepca ?? 'usunięty', jestNazwa: zdanie(z.jest.find((x) => x.symbol === k.nastepca)?.nazwa ?? '') })),
      ...obecne.filter((x) => !z.bylo.some((k) => k.nastepca === x.jest))] : baza.tabela,
    uwagi: [], przycisk: null, coDalej: ['Zmień kody dopiero wtedy, gdy zmieni się działalność spółki.'] };
}

export const zastrzezenie = (stanNa: string): string[] => [
  `Raport ma charakter wyłącznie informacyjny. Powstał automatycznie na podstawie danych Krajowego Rejestru Sądowego według stanu na ${stanNa} r. oraz klucza powiązań PKD 2007 – PKD 2025 opublikowanego przez Główny Urząd Statystyczny.`,
  'Raport nie jest poradą ani opinią prawną. Nie uwzględnia faktycznej działalności spółki ani treści jej umowy. Przed podjęciem decyzji skonsultuj sprawę z radcą prawnym lub adwokatem.',
  'W zakresie dopuszczalnym przez prawo Krystian Karpiuk Kancelaria Radcy Prawnego nie ponosi odpowiedzialności za skutki decyzji podjętych wyłącznie na podstawie raportu ani za błędy, braki i opóźnienia w danych rejestru.',
  'Pobranie raportu nie oznacza zlecenia usługi prawnej. Aktualne dane spółki zawiera odpis z KRS.',
];
