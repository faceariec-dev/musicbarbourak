// Rum týdne a speciální rumy (sekce „Rum týdne“ na úvodní stránce).
//
// 1) `rumTydne` – akční rum. Přidejte řádek s názvem rumu přesně podle lístku (napoje.ts, kategorie rum),
//    akční cenou a platností. Běžná cena a objem se vezmou z lístku. Po datu `do` akce sama zmizí
//    a sekce ukáže obecný text, dokud nepřidáte další rum. Příklad:
//    { nazev: 'Don Papa', akcniCena: 99, od: '2026-12-14', do: '2026-12-20', popis: 'Filipínský rum s tóny vanilky a medu.' },
//
// 2) `specialniRumy` – výběr z police, ukazuje se pořád (ceny z lístku).
import { napoje, type Item } from './napoje';

export interface RumTydne {
  nazev: string; // přesně jako v lístku
  akcniCena: number; // v Kč
  od?: string; // RRRR-MM-DD
  do?: string; // RRRR-MM-DD
  popis?: string;
}

export const rumTydne: RumTydne[] = [
  // TODO: doplnit aktuální rum týdne
];

export const rumTydneText = {
  nadpis: 'Rum týdne',
  lead: 'Každý týden vybíráme z police jeden rum, který nalejeme za akční cenu. Ochutnejte něco, na co byste jinak nesáhli.',
  bezAkce: 'Který rum je tento týden v akci, vám řeknou za barem. Hlásíme ho i na Facebooku a Instagramu.',
};

const vyberSpecialnich: [nazev: string, naWebu?: string][] = [
  ['Ron Zacapa 23 Centenario', 'Ron Zacapa 23'],
  ['Santiago de Cuba Extra Añejo 11 yo', 'Santiago de Cuba 11 yo'],
  ['El General 15 yo'],
  ['Don Papa'],
  ['Flor de Caña Centenario 12 yo', 'Flor de Caña 12 yo'],
  ['El Comandante Reserva Exclusiva'],
  ['Ron Abuelo Añejo 12 Años', 'Ron Abuelo 12 Años'],
  ['Legendario Elixir de Cuba 7 yo', 'Legendario 7 yo'],
];

const rumy = napoje.find((c) => c.id === 'rum')?.items ?? [];

export const specialniRumy = vyberSpecialnich
  .map(([n, web]) => {
    const i = rumy.find((r) => r.name === n);
    return i && { ...i, name: web ?? i.name };
  })
  .filter((i): i is Item => Boolean(i));

// Aktuální rum týdne (nebo undefined) s běžnou cenou a objemem z lístku
export const aktualniRum = (dnes: string) => {
  const r = rumTydne.find((r) => (!r.od || r.od <= dnes) && (!r.do || r.do >= dnes));
  if (!r) return undefined;
  const v = rumy.find((i) => i.name === r.nazev);
  return { ...r, bezneCena: v?.price, objem: v?.volume };
};
