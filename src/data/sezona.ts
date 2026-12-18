// Sezónní výzdoba webu. Po datu `do` se sama schová (skript ji odstraní, při dalším sestavení se už nevykreslí).
// Vypnout hned: aktivni: false.
export const vanoce = {
  aktivni: true,
  do: '2027-01-01', // poslední den, kdy je výzdoba vidět
  prani: 'Veselé Vánoce a šťastný nový rok 2027',
  stitek: 'Vánoce a Silvestr v Bouráku',
  ticker: ['Veselé Vánoce', 'Šťastný nový rok 2027', 'Silvestr v Bouráku'],
};

export const vanoceTed = (dnes: string) => vanoce.aktivni && dnes <= vanoce.do;
