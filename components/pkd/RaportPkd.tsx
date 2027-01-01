'use client';
import { useState } from 'react';
import type { Raport } from '@/lib/pkd/raport';
import { podsumuj } from '@/lib/pkd/teksty';
import { dokumentPdf, nazwaPliku } from '@/lib/pkd/pdf';

export default function RaportPkd({ raport }: { raport: Raport }) {
  const [czeka, setCzeka] = useState(false);
  const [blad, setBlad] = useState(false);
  const p = podsumuj(raport, new Date());

  // Biblioteka PDF wczytuje się dopiero po kliknięciu, żeby nie spowalniać strony.
  async function pobierz() {
    setCzeka(true); setBlad(false);
    try {
      const [pm, czcionki]: any[] = await Promise.all([import('pdfmake/build/pdfmake'), import('@/lib/pkd/czcionki.json')]);
      const v = czcionki.default ?? czcionki;
      const dzis = new Date();
      const blob: Blob = await new Promise((ok) => (pm.default ?? pm)
        .createPdf(dokumentPdf(raport, podsumuj(raport, dzis), dzis), undefined, { Inter: { normal: 'Inter-Regular.otf', bold: 'Inter-Bold.otf' } }, v).getBlob(ok));
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = nazwaPliku(raport);
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
      (window as any).gtag?.('event', 'pkd_raport_pdf', { stan: raport.stan }); // bez numeru KRS i nazwy
    } catch { setBlad(true); } finally { setCzeka(false); }
  }

  return (
    <div className="mt-6 border-t-4 border-[#E7A944] pt-5 text-[#111E41]">
      <p className="text-sm text-[#56658A]">{raport.nazwa} · KRS {raport.krs}</p>
      <h2 className="mt-1 text-xl font-bold sm:text-2xl">{p.tytul}</h2>
      {p.ekran.map((t) => <p key={t} className="mt-2">{t}</p>)}
      {p.rada && <p className="mt-2 font-semibold">{p.rada}</p>}
      {p.pdf && (
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button type="button" onClick={pobierz} disabled={czeka} className="min-h-[50px] rounded-lg bg-[#E7A944] px-5 py-2.5 font-bold hover:bg-[#D99A33] disabled:opacity-60">
            {czeka ? 'Przygotowuję…' : 'Pobierz raport PDF'}
          </button>
          {p.przycisk && <a href="#wycena" className="inline-flex min-h-[50px] items-center rounded-lg border-2 border-[#DCE6F6] bg-white px-5 py-2.5 font-bold text-[#20376F] hover:border-[#3459A2]">{p.przycisk}</a>}
        </div>
      )}
      {blad && <p className="mt-3 text-orange-800">Nie udało się zapisać pliku. Spróbuj jeszcze raz.</p>}
    </div>
  );
}
