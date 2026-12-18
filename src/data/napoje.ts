// Nápojový lístek podle papírového lístku (smluvní ceny platné od 1. 1. 2026). Na úvodní stránce se z každé kategorie ukáže prvních `nahled` položek,
// celý lístek je na stránce /napojovy-listek/.
// Položku přidáte nebo změníte úpravou jednoho řádku: { name, volume, price }.

export interface Item {
  name: string;
  volume?: string; // např. '0,5 l'
  price?: number; // v Kč (na webu se neukazuje, dokud je ukazatCeny = false)
  note?: string; // krátká poznámka pod názvem
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  items: Item[];
  naUvod?: boolean; // ukázat ukázku kategorie na úvodní stránce
}

export const nahled = 5;

// Ceny se na webu (lístek, Doporučujeme, speciální rumy) nezobrazují. Pro zapnutí dejte true.
export const ukazatCeny = false;

export const napoje: Category[] = [
  {
    id: "cepovane-pivo",
    title: "Čepované pivo",
    icon: "🍺",
    naUvod: true,
    items: [
      { name: "Krušovice Bohém", volume: "0,3 l", price: 33 },
      { name: "Krušovice Bohém", volume: "0,5 l", price: 53 },
      { name: "Strongbow Cider", volume: "0,4 l", price: 53 },
      { name: "Krušovice 11", volume: "0,3 l" },
      { name: "Krušovice 11", volume: "0,5 l" },
      { name: "Beránek 13°", volume: "0,4 l" },
      { name: "Beránek 13°", volume: "0,5 l" },
      { name: "IPA" },
      { name: "IPA Sunshine" },
      { name: "Strongbow Cider", volume: "0,25 l" },
    ],
  },
  {
    id: "lahvove-pivo",
    title: "Lahvové pivo",
    icon: "🍾",
    items: [
      { name: "Corona" },
      { name: "Desperados", volume: "0,33 l", price: 75 },
      { name: "Frisco", volume: "0,33 l", price: 55 },
      { name: "Heineken" },
      { name: "Imperiál" },
    ],
  },
  {
    id: "michane",
    title: "Míchané nápoje",
    icon: "🍹",
    naUvod: true,
    items: [
      { name: "Absinthe Sour" },
      { name: "Aperol Spritz", price: 135 },
      { name: "Apple Chupito" },
      { name: "B52", price: 95 },
      { name: "Baha Mama" },
      { name: "Black Fox & Energy" },
      { name: "Blue Bitch", price: 75 },
      { name: "Blue Lagoon", price: 115 },
      { name: "Bourák", price: 55, note: "Signature drink" },
      { name: "Caipirinha", price: 95 },
      { name: "Caipiroska" },
      { name: "Chupito" },
      { name: "Coral Dream" },
      { name: "Cuba Libre", price: 115 },
      { name: "Cuba Libre kýbl" },
      { name: "Cuba Libre short" },
      { name: "Dark & Stormy", price: 149 },
      { name: "Fernet Spritz", price: 95 },
      { name: "Fernet Stock Bavorák", price: 95 },
      { name: "Fizzy Gin", price: 115 },
      { name: "Fizzy Gin Pink" },
      { name: "Fizzy Vodka", price: 115 },
      { name: "Fruit Margarita Frozen", price: 185 },
      { name: "Gin & Tonic", price: 115 },
      { name: "Gin & Tonic Lemon" },
      { name: "Gin Pink & Tonic", price: 120 },
      { name: "Gliz and Glam" },
      { name: "Hemingway Special" },
      { name: "Jäger Boat" },
      { name: "JägerBomba", price: 95 },
      { name: "Jägermeister zkumavka" },
      { name: "Jungle Bird" },
      { name: "Kozičky", price: 89 },
      { name: "Krakoláda" },
    ],
  },
  {
    id: "mocktail",
    title: "Mocktail",
    icon: "🍋",
    items: [
      { name: "Bohemian Gin Pink & Tonic", price: 95 },
      { name: "Bohemian Pink Zero" },
    ],
  },
  {
    id: "rum",
    title: "Rum, elixír a spiced",
    icon: "🥃",
    naUvod: true,
    items: [
      { name: "Havana Club Añejo 3 Años", volume: "0,04 l", price: 75 },
      { name: "Rhum J.M Blanc Agricole", volume: "0,04 l" },
      { name: "Captain Morgan Original Spiced Gold", volume: "0,04 l" },
      { name: "Captain Morgan Black Spiced", volume: "0,04 l" },
      { name: "Captain Morgan Sliced Apple", volume: "0,04 l" },
      { name: "Canerock Spiced Rum", volume: "0,04 l" },
      { name: "Kraken Black Spiced", volume: "0,04 l", price: 75 },
      { name: "Republica Malina", volume: "0,04 l" },
      { name: "Republica Mango", volume: "0,04 l" },
      { name: "Kakadu Elixir de Banana", volume: "0,04 l", price: 75 },
      { name: "Gosling's Black Seal", volume: "0,04 l" },
      { name: "Planteray Original Dark", volume: "0,04 l" },
      { name: "Puntacana Club Black Rum", volume: "0,04 l" },
      { name: "Puntacana Club Tesoro", volume: "0,04 l" },
      { name: "Puntacana Club XOX", volume: "0,04 l" },
      { name: "Legendario", volume: "0,04 l" },
      { name: "Flor de Caña Carbono Neutral", volume: "0,04 l" },
      { name: "English Harbour 5 yo", volume: "0,04 l" },
      { name: "Ron Abuelo Añejo 7 Años", volume: "0,04 l", price: 85 },
      { name: "Ron Abuelo Añejo 12 Años", volume: "0,04 l", price: 120 },
      { name: "Appleton Estate 12 Rare Casks", volume: "0,04 l" },
      { name: "Rhum J.M Terroir Volcanique", volume: "0,04 l" },
      { name: "Don Papa Masskara", volume: "0,04 l" },
      { name: "El Clasico XO", volume: "0,04 l" },
      { name: "Santiago de Cuba Extra Añejo 11 yo", volume: "0,04 l" },
      { name: "El General 15 yo", volume: "0,04 l", price: 120 },
      { name: "Opthimus 15 Cum Laude", volume: "0,04 l" },
    ],
  },
  {
    id: "whisky",
    title: "Whiskey a whisky",
    icon: "🥃",
    items: [
      { name: "Johnnie Walker Red Label", volume: "0,04 l", price: 69 },
      { name: "Grant's Triple Wood", volume: "0,04 l", price: 69 },
      { name: "Grant's 8 Triple Wood", volume: "0,04 l", price: 85 },
      { name: "Grant's 12 Triple Wood", volume: "0,04 l", price: 120 },
      { name: "Tullamore D.E.W.", volume: "0,04 l" },
      { name: "Tullamore D.E.W. Honey", volume: "0,04 l" },
      { name: "Clan Campbell Honey", volume: "0,04 l" },
      { name: "Monkey Shoulder", volume: "0,04 l" },
      { name: "Aerstone Land Cask", volume: "0,04 l", price: 95 },
      { name: "Glenfiddich 12 yo", volume: "0,04 l", price: 120 },
    ],
  },
  {
    id: "bourbon",
    title: "Bourbon a Tennessee",
    icon: "🥃",
    items: [
      { name: "Jim Beam", volume: "0,04 l", price: 59 },
      { name: "Jim Beam Honey", volume: "0,04 l" },
      { name: "Jack Daniel's", volume: "0,04 l", price: 89 },
      { name: "Jack Daniel's Tennessee Honey", volume: "0,04 l" },
      { name: "Jack Daniel's Tennessee Blackberry", volume: "0,04 l" },
      { name: "Buffalo Trace Kentucky", volume: "0,04 l", price: 95 },
    ],
  },
  {
    id: "gin",
    title: "Gin",
    icon: "🫒",
    items: [
      { name: "Gordon's London Dry Gin", volume: "0,04 l", price: 75 },
      { name: "Gordon's Premium Pink Gin", volume: "0,04 l", price: 79 },
      { name: "Greenall's London Dry Gin", volume: "0,04 l" },
      { name: "Hayman's London Dry Gin", volume: "0,04 l" },
      { name: "Tanqueray London Dry Gin", volume: "0,04 l" },
      { name: "Bohemian Gin", volume: "0,04 l", price: 119 },
      { name: "Bohemian Spicer", volume: "0,04 l", price: 69 },
      { name: "Goldcock Trnkový Sloe Gin", volume: "0,04 l" },
      { name: "Gin Sul", volume: "0,04 l", price: 120 },
      { name: "G'Vine Floraison", volume: "0,04 l" },
      { name: "June by G'Vine Wild Peach", volume: "0,04 l" },
      { name: "June by G'Vine Royal Pear & Cardamom", volume: "0,04 l" },
      { name: "Twin Tigers Craft Terroir Gin", volume: "0,04 l" },
      { name: "Opihr Spices of the Orient", volume: "0,04 l" },
      { name: "Roku Gin", volume: "0,04 l", price: 99 },
    ],
  },
  {
    id: "vodka",
    title: "Vodka",
    icon: "🧊",
    items: [
      { name: "Pravda", volume: "0,04 l" },
      { name: "Smirnoff No. 21", volume: "0,04 l" },
      { name: "Amundsen Deep Blue", volume: "0,04 l", price: 59 },
      { name: "Amundsen Twist Mango & Passion Fruit", volume: "0,04 l" },
      { name: "Amundsen Twist Raspberry & Lemon", volume: "0,04 l" },
      { name: "Stoli", volume: "0,04 l" },
      { name: "Stoli Vanilla", volume: "0,04 l" },
      { name: "Stoli Salted Caramel", volume: "0,04 l" },
    ],
  },
  {
    id: "tequila",
    title: "Tequila a mezcal",
    icon: "🌵",
    items: [
      { name: "Sierra Tequila Reposado", volume: "0,04 l" },
      { name: "Sierra Tropical Chilli", volume: "0,04 l" },
      { name: "Tres Alegres Compadres Reposado", volume: "0,04 l" },
      { name: "Teremana Reposado", volume: "0,04 l" },
      { name: "Don Julio Blanco", volume: "0,04 l", price: 190 },
      { name: "San Cosme Mezcal Joven", volume: "0,04 l" },
    ],
  },
  {
    id: "brandy",
    title: "Brandy a koňak",
    icon: "🥃",
    items: [
      { name: "Metaxa 12 Stars", volume: "0,04 l" },
    ],
  },
  {
    id: "destilaty",
    title: "Ovocné a ostatní destiláty",
    icon: "🍑",
    items: [
      { name: "Bartida Slivovice", volume: "0,04 l" },
      { name: "Hruškovice", volume: "0,04 l" },
      { name: "Baron Hildprandt Malina", volume: "0,04 l" },
      { name: "Baron Hildprandt Meruňka", volume: "0,04 l" },
      { name: "Baron Hildprandt Třešeň", volume: "0,04 l" },
      { name: "Baron Hildprandt Hruška", volume: "0,04 l" },
      { name: "Baron Hildprandt Medová švestka", volume: "0,04 l" },
      { name: "Amazon Club Cachaça", volume: "0,04 l" },
    ],
  },
  {
    id: "byliny",
    title: "Bylinné likéry a lihoviny",
    icon: "🌿",
    items: [
      { name: "Becherovka", volume: "0,04 l", price: 65 },
      { name: "Fernet Stock Original", volume: "0,04 l", price: 55 },
      { name: "Fernet Stock Citrus", volume: "0,04 l" },
      { name: "Fernet Stock Lime", volume: "0,04 l", price: 55 },
      { name: "Fernet Stock Blood Orange", volume: "0,04 l", price: 55 },
      { name: "Fernet Stock Barrel Edition", volume: "0,04 l", price: 65 },
      { name: "Jägermeister", volume: "0,04 l", price: 69 },
      { name: "Jägermeister Orange", volume: "0,04 l" },
      { name: "Jägermeister Manifest", volume: "0,04 l" },
      { name: "Božkov Modrá", volume: "0,04 l" },
      { name: "Hill's Absinth", volume: "0,04 l" },
      { name: "Green Tree Absinth Fairy", volume: "0,04 l" },
    ],
  },
  {
    id: "bartida",
    title: "Bartida Original likéry a lihoviny",
    icon: "🍒",
    items: [
      { name: "Bartida Original Zelená", volume: "0,04 l" },
      { name: "Bartida Original Griotka", volume: "0,04 l", price: 60 },
      { name: "Bartida Original Čert", volume: "0,04 l", price: 60 },
      { name: "Bartida Absinth", volume: "0,04 l", price: 80 },
    ],
  },
  {
    id: "likery",
    title: "Likéry",
    icon: "🍸",
    items: [
      { name: "Liquére Griotka", volume: "0,04 l" },
      { name: "Mandlička Ratafia", volume: "0,04 l" },
      { name: "Jeřabinka", volume: "0,04 l", price: 79 },
      { name: "R. Jelínek Ořechovka", volume: "0,04 l" },
      { name: "R. Jelínek Elixír Bezový květ", volume: "0,04 l" },
      { name: "Mrs. Smith's Festive Black Cherry", volume: "0,04 l" },
      { name: "Malibu", volume: "0,04 l" },
      { name: "Midori Melon", volume: "0,04 l" },
      { name: "Passoã Passion Fruit", volume: "0,04 l" },
      { name: "Espero Caribbean Mango", volume: "0,04 l" },
      { name: "Espero Caribbean Coconut", volume: "0,04 l" },
      { name: "Espero Caribbean Orange", volume: "0,04 l" },
      { name: "Espero Caribbean Banana", volume: "0,04 l" },
      { name: "Heffron Elixir Cremoso", volume: "0,04 l" },
      { name: "Baileys Original", volume: "0,04 l", price: 59 },
      { name: "Shanky's Whip", volume: "0,04 l" },
      { name: "Bombardino", volume: "0,04 l" },
      { name: "Tatra Coffee (Karloff)", volume: "0,04 l" },
    ],
  },
  {
    id: "teple",
    title: "Teplé nápoje",
    icon: "☕",
    items: [
      { name: "Káva" },
      { name: "Čaj" },
      { name: "Grog" },
      { name: "Horká Griotka" },
    ],
  },
  {
    id: "sekt",
    title: "Sekt a šumivé víno",
    icon: "🥂",
    items: [
      { name: "Bohemia Sekt", volume: "0,75 l", price: 320 },
    ],
  },
  {
    id: "nealko",
    title: "Nealkoholické nápoje",
    icon: "🥤",
    naUvod: true,
    items: [
      { name: "Džusy Toma (dle nabídky)", volume: "0,25 l", price: 50 },
      { name: "Domácí limonáda (dle nabídky)", volume: "0,5 l", price: 65 },
      { name: "Ginger Beer" },
      { name: "Double Dutch Tonic" },
      { name: "Energy drink", volume: "0,1 l" },
      { name: "Thomas Henry Tonic Water" },
      { name: "Thomas Henry Pink Grapefruit" },
      { name: "Thomas Henry Wild Berry" },
      { name: "Thomas Henry Cherry Blossom" },
      { name: "Fentimans Premium Indian Tonic Water" },
      { name: "Double Dutch Pink Grapefruit" },
      { name: "Canada Dry Ginger Ale" },
    ],
  },
];

// „Doporučujeme“ na úvodní stránce. Odkazuje na položky lístku výše podle kategorie a názvu
// (případně objemu), takže ceny se berou z lístku a nikdy se nerozejdou.
// Výběr změníte úpravou řádků níže; položka, která v lístku není, se jen vynechá.
type Odkaz = [kategorie: string, nazev: string, objem?: string, naWebu?: string];

// Pořadí skupin = pořadí na webu; prvních `doporucujemeVlevo` skupin je v levém sloupci.
// Oba sloupce ať mají zhruba stejně řádků (nadpis skupiny = 1 řádek), jinak vpravo zůstane mezera.
const vyber: { title: string; polozky: Odkaz[] }[] = [
  {
    title: 'Míchané drinky',
    polozky: [
      ['michane', 'Aperol Spritz'],
      ['michane', 'Cuba Libre'],
      ['michane', 'Gin & Tonic'],
      ['michane', 'Dark & Stormy'],
      ['michane', 'Caipirinha'],
    ],
  },
  {
    title: 'Pivo z čepu',
    polozky: [
      ['cepovane-pivo', 'Krušovice Bohém', '0,5 l'],
      ['cepovane-pivo', 'Beránek 13°', '0,5 l'],
      ['cepovane-pivo', 'IPA'],
    ],
  },
  {
    title: 'Teplé nápoje',
    polozky: [
      ['teple', 'Grog'],
      ['teple', 'Horká Griotka'],
    ],
  },
  {
    title: 'Prémiové rumy',
    polozky: [
      ['rum', 'Appleton Estate 12 Rare Casks', undefined, 'Appleton Estate 12'],
      ['rum', 'Don Papa Masskara'],
      ['rum', 'Santiago de Cuba Extra Añejo 11 yo', undefined, 'Santiago de Cuba 11 yo'],
      ['rum', 'Ron Abuelo Añejo 12 Años', undefined, 'Ron Abuelo 12 Años'],
      ['rum', 'El General 15 yo'],
      ['rum', 'Opthimus 15 Cum Laude'],
    ],
  },
  {
    title: 'Bez alkoholu',
    polozky: [
      ['nealko', 'Domácí limonáda (dle nabídky)', undefined, 'Domácí limonáda'],
      ['mocktail', 'Bohemian Gin Pink & Tonic', undefined, 'Gin Pink & Tonic nealko'],
      ['nealko', 'Ginger Beer'],
      ['nealko', 'Double Dutch Tonic'],
    ],
  },
];

export const doporucujemeVlevo = 3;

// Prémiové rumy jsou v sekci Rum týdne (src/data/rum-tydne.ts).

export const doporucujeme = vyber
  .map((sk) => ({
    title: sk.title,
    items: sk.polozky
      .map(([k, n, o, web]) => {
        const i = napoje.find((c) => c.id === k)?.items.find((i) => i.name === n && (!o || i.volume === o));
        return i && { ...i, name: web ?? i.name };
      })
      .filter((i): i is Item => Boolean(i)),
  }))
  .filter((sk) => sk.items.length > 0);

// Jídelní lístek (TOM'S Pizza). Dokud je prázdný, na webu se nezobrazuje.
export const jidlo: Category[] = [];

export const kc = (price: number) => `${price.toLocaleString('cs-CZ')} Kč`;
