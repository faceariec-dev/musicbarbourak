// Sezónní výzdoba webu (girlanda, hvězdy, přání v úvodu, položky v pruhu).
// Vypíná se ručně: aktivni: false. Konec podle data není nastavený.
export const vanoce = {
  aktivni: true,
  // Přání v úvodu (velký vánoční nápis). Teď vypnuté, zapíná se true.
  ukazatPrani: false,
  // Přání v úvodu: do `do` (včetně) se ukazuje první, potom druhé. Přepíná se samo podle data.
  prani: [
    { text: 'Veselé Vánoce a šťastný nový rok 2027', ikona: '🎄', do: '2026-12-26' },
    { text: 'Šťastný nový rok 2027', ikona: '🥂', od: '2026-12-27' },
  ],
  ticker: ['Veselé Vánoce a šťastný nový rok 2027', 'Vánoční a silvestrovská atmosféra v Bouráku'],
};

export const vanoceTed = (_dnes?: string) => vanoce.aktivni;
