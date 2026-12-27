'use client';
import { useState, type FormEvent, type ReactNode } from 'react';
import type { Raport } from '@/lib/pkd/raport';
import { BLEDY } from '@/lib/pkd/teksty';
import RaportPkd from './RaportPkd';

// `stara` to obecna wyszukiwarka kodu, wstawiona bez żadnych zmian.
export default function WyszukiwarkaPkd({ stara }: { stara: ReactNode }) {
  const [tryb, setTryb] = useState<'krs' | 'kod'>('krs');
  const [krs, setKrs] = useState('');
  const [czeka, setCzeka] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);
  const [raport, setRaport] = useState<Raport | null>(null);

  async function sprawdz(e: FormEvent) {
    e.preventDefault();
    if (czeka) return;
    setCzeka(true); setBlad(null); setRaport(null);
    try {
      const o = await fetch('/api/pkd-krs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ krs }) });
      const d = await o.json();
      if (o.ok) {
        setRaport(d);
        (window as any).gtag?.('event', 'pkd_raport', { stan: d.stan }); // bez numeru KRS i nazwy
      } else setBlad(BLEDY[d.blad] ?? BLEDY.NIEDOSTEPNE);
    } catch { setBlad(BLEDY.NIEDOSTEPNE); } finally { setCzeka(false); }
  }
  const zakladka = (t: 'krs' | 'kod', napis: string) => (
    <button type="button" aria-pressed={tryb === t} onClick={() => setTryb(t)}
      className={`min-h-12 flex-1 rounded-lg border-2 px-3 py-2 font-bold sm:flex-none sm:px-6 ${tryb === t ? 'border-[#111E41] bg-[#111E41] text-white' : 'border-[#DCE6F6] bg-white text-[#20376F] hover:border-[#3459A2]'}`}>{napis}</button>
  );
  return (
    <div>
      <div className="mb-3 flex gap-2">{zakladka('krs', 'Sprawdź całą spółkę')}{zakladka('kod', 'Sprawdź jeden kod')}</div>
      <div hidden={tryb !== 'kod'} className="[&>div]:border [&>div]:border-[#DCE6F6]">{stara}</div>
      <div hidden={tryb !== 'krs'} className="rounded-2xl border border-[#DCE6F6] bg-white p-6 text-[#111E41] shadow-lg sm:p-8">
        <form onSubmit={sprawdz}>
          <label htmlFor="pkd-krs" className="mb-2 block font-semibold">Numer KRS spółki</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input id="pkd-krs" value={krs} onChange={(e) => setKrs(e.target.value)} inputMode="numeric" autoComplete="off" maxLength={14} placeholder="np. 0000123456"
              className="w-full rounded-xl border-2 border-[#8C9BB8] px-4 py-3 font-mono text-lg outline-none focus-visible:border-[#20376F] focus-visible:ring-2 focus-visible:ring-[#DCE6F6]" />
            <button disabled={czeka} className="min-h-12 shrink-0 rounded-lg bg-[#E7A944] px-8 py-3 font-bold hover:bg-[#D99A33] disabled:opacity-60">{czeka ? 'Sprawdzam…' : 'Sprawdź'}</button>
          </div>
        </form>
        <div aria-live="polite">
          {blad && <p className="mt-4 rounded-lg bg-orange-50 p-4 text-orange-900">{blad}</p>}
          {raport && <RaportPkd raport={raport} />}
        </div>
      </div>
    </div>
  );
}
