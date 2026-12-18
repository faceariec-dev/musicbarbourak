// Velký promo blok Winter Rum Club na úvodní stránce (pod pruhem novinek).
// Údaje z https://wrc.rumrock.cz/ (stav 11. 12. 2026). Po datu `do` blok sám zmizí.
// Pro další ročník stačí přepsat údaje, plakát a QR kód.
import logo from '../assets/wrc/wrc-logo.png';
import alkoholog from '../assets/wrc/alkoholog.png';
import rumrock from '../assets/wrc/rumrock.png';
import foto from '../assets/wrc/wrc-2026-atmosfera.jpg';

export const wrc = {
  do: '2027-03-13', // poslední den, kdy se blok ukazuje
  nazev: 'Winter Rum Club',
  rocnik: '2. ročník zimního rumového festivalu',
  datum: 'Sobota 13. března 2027',
  cas: '14:00–22:00',
  cena: '390 Kč',
  cenaPozn: 'Welcome drink v ceně',
  popis:
    'Největší rumová akce zimy je zase u nás v Bouráku. Desítky výběrových rumů z celého světa, dovozci a ambasadoři značek u stolů, raritní lahve s příběhem a rumová komunita pod jednou střechou. Loňský první ročník byl vyprodaný.',
  vstupenky: 'https://www.alkoholog.cz/winter-rum-club-2027/',
  web: 'https://wrc.rumrock.cz/',
  qr: 'qr/winter-rum-club.svg',
  masterclassy: [
    { cas: '15:00', nazev: 'Hampden Great House', kdo: 'Pavel Ungr, RumRock.cz' },
    { cas: '16:00', nazev: 'Nově otevřené palírny', kdo: 'Lukáš Dvořák, Casa Havana' },
    { cas: '17:00', nazev: 'To nejlepší z Jamajky', kdo: 'Ambasador UPB' },
    { cas: '18:00', nazev: 'Velier × Foursquare', kdo: 'Pavel Ungr, RumRock.cz' },
    { cas: '20:00', nazev: 'Rumy z cest', kdo: 'Viktor Gleich, Alkoholog.cz' },
  ],
  masterclassPozn: 'Master classy pro 10 lidí od 299 Kč, přikupují se ke vstupence.',
  vystavovatele: ['Rum Friendly Club', 'VRAK', 'Ultra Premium Brands', 'Fenix Drinks', 'Global Wines and Spirits', 'La Casa de La Havana vieja', 'Alkohol.cz', 'Čokoláda.cz', 'Premirum', 'Eminente'],
  logo,
  foto,
  poradatele: [
    { nazev: 'Alkoholog.cz', logo: alkoholog, odkaz: 'https://www.alkoholog.cz/', svetle: true },
    { nazev: 'RumRock.cz', logo: rumrock, odkaz: 'https://www.rumrock.cz/', svetle: false },
  ],
};
