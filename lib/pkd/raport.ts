// Silnik raportu PKD. Czysta funkcja: odpis pełny KRS + tabele GUS -> raport.
// Bez AI, bez sieci, bez zależności. Tabele to pliki, które strona już ma w /public.

export type Kod2007 = { p: string; n: string; t: string[]; i: string | null; m: number };
export type Tabele = {
  d: Record<string, Kod2007>;      // pkd-klucze-all.json: kody PKD 2007
  n: Record<string, string>;       // pkd-klucze-all.json: nazwy PKD 2025 będące odpowiednikami
  tylko25: Record<string, string>; // pkd-2025-tylko.json: symbole istniejące tylko w PKD 2025
};

export type Klasyfikacja = 'PKD2007' | 'PKD2025' | 'STARSZA' | 'NIEUSTALONA';
export type Skutek =
  | 'BEZ_ZMIANY_NUMERU' | 'NOWY_NUMER' | 'WYBOR_SYSTEMU' | 'WYKRESLENIE'
  | 'JUZ_2025' | 'DO_SPRAWDZENIA';
export type Stan = 'PROGNOZA' | 'PO_ZMIANIE' | 'MIESZANY' | 'NIEROZSTRZYGNIETY' | 'BRAK_PKD' | 'WYKRESLONY';

export type Kod = { symbol: string; nazwa: string };
export type Wiersz = {
  symbol: string; opis: string; przewazajaca: boolean; dataWpisu: string;
  klasyfikacja: Klasyfikacja; skutek: Skutek;
  po: Kod | null;                  // kod, który wskazuje klucz GUS
  inne: Kod[];                     // pozostałe odpowiedniki z klucza
  pulapka: string | null;          // co ten sam numer oznacza w PKD 2025
};
export type Zmiana = { tryb: 'AUTOMAT' | 'WNIOSEK'; bylo: (Kod & { nastepca: string | null })[]; jest: Kod[]; dataWpisu: string; numerWpisu: string;
  dawne: Wiersz[];                 // stare kody opisane tak jak w prognozie
  pozaKluczem: Kod[]; brakujace: Kod[] };
export type Raport = {
  krs: string; nazwa: string; stanNa: string; stan: Stan;
  wiersze: Wiersz[]; zmiana: Zmiana | null;
  licznik: Record<Skutek, number>;
  kodyPo: string[];                // różne kody PKD 2025, które zostaną po zmianie
};

type Pozycja = { opis?: string; kodDzial: string; kodKlasa?: string; kodPodklasa?: string;
  nrWpisuWprow: string; nrWpisuWykr?: string; przewazajaca: boolean };

const PKD2025_OD = 20250101;
const PKD2007_OD = 20080101;
const PKD2004_DO = 20091231;
const KONIEC_OKRESU = 20261231;
const norm = (s: string) => s.toLowerCase().replace(/[^a-ząćęłńóśźż0-9]/g, '');
const naLiczbe = (d: string) => { const [a, b, c] = d.split('.'); return Number(c + b + a); };

export function symbol(p: { kodDzial: string; kodKlasa?: string; kodPodklasa?: string }): string {
  return [p.kodDzial, p.kodKlasa, p.kodPodklasa].filter(Boolean).join('.');
}

function pozycje(dane: any): Pozycja[] {
  const przedmiot = dane?.dzial3?.przedmiotDzialalnosci ?? {};
  const zbierz = (lista: any, przewazajaca: boolean): Pozycja[] =>
    (lista ?? []).flatMap((g: any) => (g.pozycja ?? []).map((p: any) => ({ ...p, przewazajaca })));
  return [
    ...zbierz(przedmiot.przedmiotPrzewazajacejDzialalnosci, true),
    ...zbierz(przedmiot.przedmiotPozostalejDzialalnosci, false),
  ];
}

export function zbudujRaport(odpowiedz: any, tab: Tabele): Raport {
  const odpis = odpowiedz?.odpis;
  if (!odpis?.naglowekP?.numerKRS || !odpis?.dane) throw new Error('ZLY_ODPIS');
  const wpisy: any[] = odpis.naglowekP.wpis ?? [];
  const dataWpisu = (nr: string): string =>
    wpisy.find((w) => String(w.numerWpisu) === String(nr))?.dataWpisu ?? '';
  // Wzór z wpisów automatycznych ze stycznia 2026 r.: sygnatura „PKD/...", sąd „SYSTEM".
  const automat = (nr: string): boolean => {
    const w = wpisy.find((x) => String(x.numerWpisu) === String(nr));
    return /^PKD\//.test(w?.sygnaturaAktSprawyDotyczacejWpisu ?? '') && w?.oznaczenieSaduDokonujacegoWpisu === 'SYSTEM';
  };
  const nazwa25 = (s: string): string | undefined => tab.n[s] ?? tab.tylko25[s];
  const kod25 = (s: string): Kod => ({ symbol: s, nazwa: nazwa25(s) ?? '' });

  const wszystkie = pozycje(odpis.dane);
  const aktywne = wszystkie.filter((p) => !p.nrWpisuWykr);

  // Krok 1: klasyfikacja z opisu i daty wpisu. null = opis i symbol pasują do obu.
  const wstepna = (p: Pozycja): Klasyfikacja | null => {
    const s = symbol(p);
    const data = dataWpisu(p.nrWpisuWprow);
    if (!data) return 'NIEUSTALONA';
    const opis = norm(p.opis ?? '');
    const stary = tab.d[s];
    const pasuje07 = !!stary && norm(stary.n) === opis;
    const pasuje25 = nazwa25(s) !== undefined && norm(nazwa25(s)!) === opis;
    const dzien = naLiczbe(data);
    if (dzien < PKD2025_OD) {
      if (pasuje07) return 'PKD2007';
      if (dzien < PKD2007_OD || !stary) return 'STARSZA';
      return dzien > PKD2004_DO ? 'PKD2007' : 'NIEUSTALONA'; // po 2009 r. rozstrzyga symbol, opisy bywają skrócone
    }
    if (dzien > KONIEC_OKRESU && automat(p.nrWpisuWprow) && nazwa25(s) !== undefined) return 'PKD2025';
    if (pasuje07 && automat(p.nrWpisuWprow)) return 'PKD2007'; // styczeń 2026: zmiana w obrębie PKD 2007
    if (pasuje07 && pasuje25) return null;
    if (pasuje07) return 'PKD2007';
    if (pasuje25) return 'PKD2025';
    return 'NIEUSTALONA';
  };

  // Krok 2: przy null rozstrzygają inne kody z tego samego wpisu, o ile są zgodne.
  const klasyfikacja = (p: Pozycja): Klasyfikacja => {
    const k = wstepna(p);
    if (k) return k;
    const sasiedzi = new Set(wszystkie
      .filter((q) => q.nrWpisuWprow === p.nrWpisuWprow)
      .map(wstepna).filter((x) => x === 'PKD2007' || x === 'PKD2025'));
    return sasiedzi.size === 1 ? [...sasiedzi][0]! : 'NIEUSTALONA';
  };

  const opisz = (p: Pozycja): Wiersz => {
    const s = symbol(p);
    const k = klasyfikacja(p);
    const baza = { symbol: s, opis: p.opis ?? '', przewazajaca: p.przewazajaca,
      dataWpisu: dataWpisu(p.nrWpisuWprow), klasyfikacja: k };
    const pusty = { po: null, inne: [] as Kod[], pulapka: null };
    if (k === 'PKD2025') return { ...baza, ...pusty, skutek: 'JUZ_2025' as const };
    const w = tab.d[s];
    // Nie wiadomo, z której klasyfikacji pochodzi, ale wynik w obu jest ten sam.
    if (k === 'NIEUSTALONA' && wstepna(p) === null && w && w.t.length === 1 && w.i === s)
      return { ...baza, po: kod25(s), inne: [], pulapka: null, skutek: 'BEZ_ZMIANY_NUMERU' as const };
    if (k !== 'PKD2007' || !w) return { ...baza, ...pusty, skutek: 'DO_SPRAWDZENIA' as const };
    const inne = w.t.filter((x) => x !== w.i).map(kod25);
    const pulapka = w.i !== s && nazwa25(s) !== undefined && norm(nazwa25(s)!) !== norm(w.n)
      ? nazwa25(s)! : null;
    if (w.i === null) return { ...baza, po: null, inne, pulapka, skutek: 'WYKRESLENIE' as const };
    const skutek: Skutek = w.t.length > 1 ? 'WYBOR_SYSTEMU' : w.i === s ? 'BEZ_ZMIANY_NUMERU' : 'NOWY_NUMER';
    return { ...baza, po: kod25(w.i), inne, pulapka, skutek };
  };
  const wiersze = aktywne.map(opisz);

  const licznik: Record<Skutek, number> = { BEZ_ZMIANY_NUMERU: 0, NOWY_NUMER: 0,
    WYBOR_SYSTEMU: 0, WYKRESLENIE: 0, JUZ_2025: 0, DO_SPRAWDZENIA: 0 };
  wiersze.forEach((w) => { licznik[w.skutek]++; });

  // Krok 3: „było -> jest" dla wpisu, który wprowadził kody PKD 2025.
  let zmiana: Zmiana | null = null;
  const wpisy25 = [...new Set(aktywne.filter((p) => klasyfikacja(p) === 'PKD2025').map((p) => p.nrWpisuWprow))]
    .sort((a, b) => Number(b) - Number(a));
  const nr = wpisy25.find((x) => wszystkie.some((p) => p.nrWpisuWykr === x && klasyfikacja(p) === 'PKD2007'));
  if (nr) {
    const bylo = wszystkie.filter((p) => p.nrWpisuWykr === nr);
    const jest = wszystkie.filter((p) => p.nrWpisuWprow === nr);
    const zKlucza = new Set(bylo.map((p) => tab.d[symbol(p)]?.i).filter((x): x is string => !!x));
    const wpisane = new Set(jest.map(symbol));
    const naKod = (p: Pozycja): Kod => ({ symbol: symbol(p), nazwa: p.opis ?? '' });
    zmiana = { tryb: automat(nr) ? 'AUTOMAT' : 'WNIOSEK', 
      bylo: bylo.map((p) => { const i = tab.d[symbol(p)]?.i; return { ...naKod(p), nastepca: i && wpisane.has(i) ? i : null }; }), jest: jest.map(naKod), dataWpisu: dataWpisu(nr), numerWpisu: nr,
      dawne: bylo.map(opisz),
      pozaKluczem: jest.filter((p) => !zKlucza.has(symbol(p))).map(naKod),
      brakujace: [...zKlucza].filter((s) => !wpisane.has(s)).map(kod25) };
  }

  const nowe = licznik.JUZ_2025, spr = licznik.DO_SPRAWDZENIA, stare = wiersze.length - nowe - spr;
  const wykreslony = wpisy.some((w) => /^WYKREŚLENIE Z KRAJOWEGO REJESTRU/i.test(w.opis ?? ''));
  const stan: Stan = wykreslony ? 'WYKRESLONY'
    : !wiersze.length ? 'BRAK_PKD'
    : spr ? 'NIEROZSTRZYGNIETY'
    : stare && nowe ? 'MIESZANY'
    : stare ? 'PROGNOZA' : 'PO_ZMIANIE';

  const nazwy = odpis.dane.dzial1?.danePodmiotu?.nazwa ?? [];
  const aktualna = Array.isArray(nazwy) ? nazwy.find((x: any) => !x.nrWpisuWykr) ?? nazwy.at(-1) : { nazwa: nazwy };
  return { krs: odpis.naglowekP.numerKRS, nazwa: aktualna?.nazwa ?? '', stanNa: odpis.naglowekP.stanZDnia ?? '',
    stan, wiersze, zmiana, licznik,
    kodyPo: [...new Set(wiersze.map((w) => (w.skutek === 'JUZ_2025' ? w.symbol : w.po?.symbol)).filter((x): x is string => !!x))] };
}
