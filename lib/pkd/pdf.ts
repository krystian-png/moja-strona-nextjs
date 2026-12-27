// Układ PDF dla biblioteki pdfmake. Sam opis dokumentu, bez pobierania danych.
import type { Raport } from './raport';
import { zastrzezenie, type Podsumowanie } from './teksty';

const GRAFIT = '#111E41', BRAZ = '#20376F', BURSZTYN = '#E7A944', TLO = '#FAF7F2', RAMKA = '#E7A944', SZARY = '#56658A';
const ramka = { hLineWidth: (i: number) => (i === 0 ? 4 : 0), vLineWidth: () => 0, hLineColor: () => RAMKA };
const LOGO = `<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 3H7a3 3 0 0 0-3 3v23a3 3 0 0 0 3 3h17a3 3 0 0 0 3-3V9l-6-6Z" stroke="${GRAFIT}" stroke-width="2" stroke-linejoin="round"/><path d="M20 3v7h7M9 15h12M9 20h12M9 25h7" stroke="${GRAFIT}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="25" r="8" fill="${BURSZTYN}"/><path d="m21 25 3 3 5-6" stroke="${GRAFIT}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const data = (d: Date) => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
export const nazwaPliku = (r: Raport) => `Raport_PKD_KRS_${r.krs}.pdf`;

export function dokumentPdf(r: Raport, p: Podsumowanie, dzis: Date): any {
  const h = (text: string) => ({ text, style: 'h', margin: [0, 14, 0, 6] });
  const kom = (kod: string, nazwa: string, kolor: string) => ({ stack: [{ text: kod, bold: true, color: /^\d/.test(kod) ? kolor : kod === '–' ? SZARY : kod === 'bez zmian' ? '#166534' : '#991B1B' }, ...(nazwa ? [{ text: nazwa, fontSize: 9, color: SZARY }] : [])] });
  const linie = { hLineWidth: (i: number) => (i < 2 ? 0 : 0.5), vLineWidth: () => 0, hLineColor: () => '#CBD5E1', paddingTop: () => 4, paddingBottom: () => 4, paddingLeft: () => 10, paddingRight: () => 10 };
  return {
    info: { title: `Raport o kodach PKD, KRS ${r.krs}`, author: 'ZmianaKRS.pl' },
    pageSize: 'A4', pageMargins: [44, 62, 44, 40], defaultStyle: { font: 'Inter', fontSize: 10, lineHeight: 1.16, color: '#111E41' },
    styles: { h: { fontSize: 14, bold: true, color: GRAFIT } },
    header: { margin: [44, 22, 44, 0], columns: [{ svg: LOGO, width: 22 }, { text: [{ text: 'zmiana', color: GRAFIT }, { text: 'krs.pl', color: '#C98A22' }], bold: true, fontSize: 14, margin: [6, 3, 0, 0] }, { text: `Raport z ${data(dzis)} r.`, alignment: 'right', color: SZARY, fontSize: 9, margin: [0, 6, 0, 0] }] },
    footer: (str: number, z: number) => ({ margin: [44, 10, 44, 0], fontSize: 8.5, color: SZARY, columns: [{ text: 'Materiał informacyjny. Zastrzeżenia na końcu raportu.' }, { text: `Strona ${str} z ${z}`, alignment: 'right' }] }),
    content: [
      { text: 'Raport o kodach PKD spółki', fontSize: 23, bold: true, color: GRAFIT },
      { text: r.nazwa, bold: true, margin: [0, 6, 0, 0] },
      { text: `KRS ${r.krs}, dane rejestru według stanu na ${r.stanNa} r.`, color: SZARY, fontSize: 9.5 },
      { margin: [0, 16, 0, 0], table: { widths: ['*'], body: [[{ fillColor: TLO, margin: [18, 12, 18, 13], stack: [{ text: p.tytul, fontSize: 16, bold: true, color: GRAFIT }, ...p.ekran.map((t) => ({ text: t, margin: [0, 4, 0, 0] })), { text: p.rada, bold: true, margin: [0, 6, 0, 0] }] }]] }, layout: ramka },
      h('Kody PKD'),
      { table: { headerRows: 1, dontBreakRows: true, widths: ['*', '*'], body: [p.kolumny.map((text) => ({ text, bold: true, color: BRAZ, fillColor: '#DCE6F6' })), ...p.tabela.map((w) => [kom(w.bylo, w.byloNazwa, GRAFIT), kom(w.jest, w.jestNazwa, BRAZ)])] }, layout: linie },
      ...(p.uwagi.length ? [...p.uwagi.map((u, i) => ({ unbreakable: true, margin: [0, 0, 0, 7], stack: [...(i === 0 ? [h('Na co uważać')] : []), { text: [{ text: u.symbol, bold: true }, ` ${u.nazwa}`] }, { text: u.tresc, fontSize: 9.5, margin: [0, 2, 0, 0] }, ...(u.inne ? [{ text: `Kody do rozważenia: ${u.inne}.`, fontSize: 9, color: SZARY, margin: [0, 1, 0, 0] }] : [])] }))] : []),
      { unbreakable: true, stack: [h('Co dalej'), { ol: p.coDalej.map((text) => ({ text, margin: [0, 0, 0, 3] })) }] },
      { unbreakable: true, stack: [{ margin: [0, 14, 0, 0], table: { widths: ['*'], body: [[{ fillColor: TLO, margin: [18, 10, 18, 11], stack: [{ text: 'Potrzebujesz pomocy z kodami PKD?', bold: true, fontSize: 12, color: GRAFIT }, { text: 'Dobierzemy kody do działalności spółki, sprawdzimy umowę i złożymy wniosek do KRS.', margin: [0, 3, 0, 5] }, { text: [{ text: '572 234 779', link: 'tel:+48572234779' }, '    ', { text: 'biuro@zmianakrs.pl', link: 'mailto:biuro@zmianakrs.pl' }, '    ', { text: 'zmianakrs.pl', link: 'https://zmianakrs.pl/uslugi/zmiana-kodow-pkd' }], bold: true, color: BRAZ }] }]] }, layout: ramka },
      { margin: [0, 14, 0, 0], stack: [{ canvas: [{ type: 'line', x1: 0, y1: 0, x2: 507, y2: 0, lineWidth: 0.7, lineColor: '#94A3B8' }] }, { text: 'Zastrzeżenia', bold: true, fontSize: 10, margin: [0, 5, 0, 2] }, ...zastrzezenie(r.stanNa).map((text) => ({ text, fontSize: 8.5, color: '#334155', margin: [0, 0, 0, 2] }))] }] },
    ],
  };
}
