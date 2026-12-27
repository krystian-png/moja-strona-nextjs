import { NextResponse } from 'next/server';
import klucze from '@/public/pkd-klucze-all.json';
import tylko25 from '@/public/pkd-2025-tylko.json';
import { zbudujRaport, type Raport, type Tabele } from '@/lib/pkd/raport';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TABELE = { ...(klucze as unknown as Omit<Tabele, 'tylko25'>), tylko25: tylko25 as Record<string, string> };
const GODZINA = 3_600_000;
const pamiec = new Map<string, { do: number; raport: Raport }>();
const licznik = new Map<string, { do: number; ile: number }>();
const blad = (kod: string, status: number) =>
  NextResponse.json({ blad: kod }, { status, headers: { 'Cache-Control': 'no-store' } });

// Limit podstawowy, liczony osobno w każdej instancji. Właściwy limit ustawia się w zaporze Vercela.
function zaDuzo(ip: string): boolean {
  const teraz = Date.now();
  if (licznik.size > 5000) licznik.clear();
  const w = licznik.get(ip);
  if (!w || w.do < teraz) { licznik.set(ip, { do: teraz + 600_000, ile: 1 }); return false; }
  return ++w.ile > 20;
}

// POST, żeby numer KRS nie trafiał do adresu ani do logów żądań.
export async function POST(req: Request) {
  if (zaDuzo(req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '?')) return blad('LIMIT', 429);
  const dane = await req.json().catch(() => null);
  const cyfry = String(dane?.krs ?? '').replace(/\s/g, '');
  if (!/^\d{1,10}$/.test(cyfry) || Number(cyfry) === 0) return blad('ZLY_NUMER', 400);
  const krs = cyfry.padStart(10, '0');

  const z = pamiec.get(krs);
  if (z && z.do > Date.now()) return NextResponse.json(z.raport, { headers: { 'Cache-Control': 'no-store' } });

  try {
    const odp = await fetch(`https://api-krs.ms.gov.pl/api/krs/OdpisPelny/${krs}?rejestr=P&format=json`,
      { cache: 'no-store', signal: AbortSignal.timeout(9000) });
    if (odp.status === 404) return blad('BRAK', 404);
    if (!odp.ok) return blad('NIEDOSTEPNE', 503);
    const raport = zbudujRaport(await odp.json(), TABELE);
    if (raport.krs !== krs) return blad('NIEDOSTEPNE', 503);
    if (pamiec.size > 500) pamiec.clear();
    pamiec.set(krs, { do: Date.now() + GODZINA, raport });
    return NextResponse.json(raport, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return blad('NIEDOSTEPNE', 503);
  }
}
