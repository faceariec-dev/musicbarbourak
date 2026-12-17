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
      { name: "Pivní speciál", volume: "0,4 l", price: 53 },
      { name: "Strongbow Cider", volume: "0,4 l", price: 53 },
      { name: "Zlatopramen Radler Grep nealko", volume: "0,5 l", price: 49 },
      { name: "Zlatopramen Radler Grep nealko", volume: "0,3 l", price: 39 },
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
      { name: "Krušovice nealko", volume: "0,5 l", price: 45 },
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
      { name: "Captain Morgan & Cola", price: 95 },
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
      { name: "Limoncello Spritz", price: 135 },
      { name: "Long Island Iced Tea", price: 165 },
      { name: "Margarita", price: 170 },
      { name: "Mimosa", price: 105 },
      { name: "Mojito", price: 135 },
      { name: "Moscow Mule", price: 115 },
      { name: "Piña Colada", price: 135 },
      { name: "Piña Colada Kraken", price: 160 },
      { name: "Sarti Spritz", price: 135 },
      { name: "Sex on the Beach", price: 125 },
      { name: "Skinny Bitch", price: 85 },
      { name: "Tequila Sunrise", price: 125 },
      { name: "Vesper", price: 190 },
      { name: "White Russian", price: 90 },
    ],
  },
  {
    id: "mocktail",
    title: "Mocktail",
    icon: "🍋",
    items: [
      { name: "Mojito Virgin", price: 95 },
      { name: "Bohemian Gin Pink & Tonic", price: 95 },
      { name: "Bohemian Pink Zero" },
    ],
  },
  {
    id: "rum",
    title: "Rum / tuzemák / elixír / spiced",
    icon: "🥃",
    naUvod: true,
    items: [
      { name: "Bandita Black", volume: "0,04 l" },
      { name: "Božkov Černý", volume: "0,04 l" },
      { name: "Božkov Originál (tuzemský)", volume: "0,04 l", price: 50 },
      { name: "Božkov Republica Exclusive", volume: "0,04 l", price: 60 },
      { name: "Bumbu", volume: "0,04 l" },
      { name: "Cachaça Ouro", volume: "0,04 l", price: 69 },
      { name: "Canerock", volume: "0,04 l" },
      { name: "Captain Morgan Apple", volume: "0,04 l" },
      { name: "Captain Morgan Black", volume: "0,04 l" },
      { name: "Captain Morgan Dark", volume: "0,04 l" },
      { name: "Captain Morgan Spiced Gold", volume: "0,04 l", price: 65 },
      { name: "Captain Morgan Tiki", volume: "0,04 l" },
      { name: "Captain Morgan White", volume: "0,04 l" },
      { name: "Cortez Blanco", volume: "0,04 l", price: 65 },
      { name: "Cubaney", volume: "0,04 l" },
      { name: "Diplomatico", volume: "0,04 l" },
      { name: "Don Papa", volume: "0,04 l", price: 120 },
      { name: "Dos Madeiras", volume: "0,04 l" },
      { name: "El Clasico Overproof", volume: "0,04 l" },
      { name: "El Comandante 75,5 %", volume: "0,04 l" },
      { name: "El Comandante Reserva Exclusiva", volume: "0,04 l", price: 120 },
      { name: "El General 15 yo", volume: "0,04 l", price: 120 },
      { name: "Espero Rum", volume: "0,04 l", price: 95 },
      { name: "Flor de Caña Centenario 12 yo", volume: "0,04 l", price: 120 },
      { name: "Flor de Caña Extra Seco 4 yo", volume: "0,04 l", price: 65 },
      { name: "Gosling's Black Seal", volume: "0,04 l" },
      { name: "Havana Club Añejo 3 Años", volume: "0,04 l", price: 75 },
      { name: "Havana Club Especial", volume: "0,04 l" },
      { name: "Kakadu Elixir de Banana", volume: "0,04 l", price: 75 },
      { name: "Kraken Black Spiced", volume: "0,04 l", price: 75 },
      { name: "Legendario Elixir de Cuba 7 yo", volume: "0,04 l", price: 90 },
      { name: "Legendario Ronssé", volume: "0,04 l", price: 85 },
      { name: "Ron Abuelo Añejo 12 Años", volume: "0,04 l", price: 120 },
      { name: "Ron Abuelo Añejo 7 Años", volume: "0,04 l", price: 85 },
      { name: "Ron Zacapa 23 Centenario", volume: "0,04 l", price: 149 },
      { name: "Santiago de Cuba Añejo 8 yo", volume: "0,04 l", price: 99 },
      { name: "Santiago de Cuba Extra Añejo 11 yo", volume: "0,04 l", price: 149 },
    ],
  },
  {
    id: "whisky",
    title: "Whiskey a whisky",
    icon: "🥃",
    items: [
      { name: "Aerstone Land Cask 10 yo", volume: "0,04 l", price: 95 },
      { name: "Ballantine's Brasil", volume: "0,04 l" },
      { name: "Buffalo Trace Kentucky", volume: "0,04 l", price: 95 },
      { name: "Clan Campbell", volume: "0,04 l", price: 55 },
      { name: "Clan Campbell Honey", volume: "0,04 l", price: 55 },
      { name: "Dubliner Irish Whiskey Liqueur", volume: "0,04 l", price: 65 },
      { name: "Glenfiddich 12 yo", volume: "0,04 l", price: 120 },
      { name: "Grant's", volume: "0,04 l", price: 69 },
      { name: "Grant's 12", volume: "0,04 l", price: 120 },
      { name: "Grant's 8", volume: "0,04 l", price: 85 },
      { name: "Johnnie Walker Black Label", volume: "0,04 l", price: 120 },
      { name: "Johnnie Walker Red Label", volume: "0,04 l", price: 69 },
      { name: "Monkey Shoulder", volume: "0,04 l", price: 120 },
      { name: "Tullamore D.E.W.", volume: "0,04 l", price: 69 },
      { name: "Tullamore D.E.W. Honey", volume: "0,04 l", price: 69 },
    ],
  },
  {
    id: "bourbon",
    title: "Bourbon",
    icon: "🥃",
    items: [
      { name: "Four Roses", volume: "0,04 l" },
      { name: "Jack Daniel's", volume: "0,04 l", price: 89 },
      { name: "Jack Daniel's Apple", volume: "0,04 l", price: 89 },
      { name: "Jack Daniel's Blackberry", volume: "0,04 l", price: 89 },
      { name: "Jack Daniel's Fire", volume: "0,04 l", price: 89 },
      { name: "Jack Daniel's Honey (likér)", volume: "0,04 l", price: 89 },
      { name: "Jim Beam", volume: "0,04 l", price: 59 },
      { name: "Jim Beam Apple", volume: "0,04 l", price: 59 },
      { name: "Jim Beam Honey (likér)", volume: "0,04 l", price: 59 },
    ],
  },
  {
    id: "gin",
    title: "Gin",
    icon: "🫒",
    items: [
      { name: "Bohemian Gin", volume: "0,04 l", price: 119 },
      { name: "Gin G'Vine", volume: "0,04 l", price: 90 },
      { name: "Gin June", volume: "0,04 l", price: 90 },
      { name: "Gin Sul", volume: "0,04 l", price: 120 },
      { name: "Gordon's Lemon", volume: "0,04 l" },
      { name: "Gordon's London Dry Gin", volume: "0,04 l", price: 75 },
      { name: "Gordon's Premium Pink Gin", volume: "0,04 l", price: 79 },
      { name: "Hendrick's Gin", volume: "0,04 l", price: 120 },
      { name: "Roku Gin", volume: "0,04 l", price: 99 },
      { name: "Tanqueray London Dry Gin", volume: "0,04 l", price: 95 },
    ],
  },
  {
    id: "vodka",
    title: "Vodka",
    icon: "🧊",
    items: [
      { name: "Absolut", volume: "0,04 l" },
      { name: "Amundsen Deep Blue", volume: "0,04 l", price: 59 },
      { name: "Amundsen Expedition", volume: "0,04 l" },
      { name: "Amundsen Twist", volume: "0,04 l" },
      { name: "Finlandia Coconut", volume: "0,04 l", price: 60 },
      { name: "Pravda", volume: "0,04 l", price: 105 },
      { name: "Stoli", volume: "0,04 l", price: 79 },
      { name: "Vodka Seven", volume: "0,04 l", price: 59 },
    ],
  },
  {
    id: "tequila",
    title: "Tequila",
    icon: "🌵",
    items: [
      { name: "Tres Alegres Compadres Blanco", volume: "0,04 l", price: 95 },
      { name: "Tres Alegres Compadres Reposado", volume: "0,04 l", price: 95 },
      { name: "Teremana Blanco", volume: "0,04 l", price: 120 },
      { name: "Teremana Reposado", volume: "0,04 l", price: 120 },
      { name: "Herencia de Plata Blanco", volume: "0,04 l", price: 95 },
      { name: "Don Julio Blanco", volume: "0,04 l", price: 190 },
      { name: "Mezcal San Cosme", volume: "0,04 l", price: 130 },
    ],
  },
  {
    id: "brandy",
    title: "Brandy a koňak",
    icon: "🥃",
    items: [
      { name: "Metaxa Honey Shot", volume: "0,04 l", price: 50 },
      { name: "Rémy Martin", volume: "0,04 l", price: 120 },
      { name: "Metaxa 12*", volume: "0,04 l", price: 120 },
      { name: "Calvados", volume: "0,04 l" },
    ],
  },
  {
    id: "destilaty",
    title: "Ovocné a ostatní destiláty",
    icon: "🍑",
    items: [
      { name: "Baron Hildprandt Hruška", volume: "0,04 l" },
      { name: "Baron Hildprandt Hruška s medem", volume: "0,04 l" },
      { name: "Baron Hildprandt Malina", volume: "0,04 l" },
      { name: "Baron Hildprandt Meruňka", volume: "0,04 l" },
      { name: "Baron Hildprandt Švestka", volume: "0,04 l" },
      { name: "Baron Hildprandt Švestka s medem", volume: "0,04 l" },
      { name: "Baron Hildprandt Třešeň", volume: "0,04 l" },
      { name: "Baron Trenck", volume: "0,04 l" },
      { name: "Bartida Slivovice", volume: "0,04 l", price: 65 },
      { name: "Hruškovice", volume: "0,04 l" },
      { name: "Sambuca", volume: "0,04 l", price: 85 },
    ],
  },
  {
    id: "byliny",
    title: "Bylinné likéry a lihoviny",
    icon: "🌿",
    items: [
      { name: "Becherovka", volume: "0,04 l", price: 65 },
      { name: "Becherovka ochucená", volume: "0,04 l", price: 65 },
      { name: "Black Fox", volume: "0,04 l" },
      { name: "Bohemian Spicer", volume: "0,04 l", price: 69 },
      { name: "Fernet Blood Orange", volume: "0,04 l", price: 55 },
      { name: "Fernet Lime", volume: "0,04 l", price: 55 },
      { name: "Fernet Stock Barrel", volume: "0,04 l", price: 65 },
      { name: "Fernet Stock Citrus", volume: "0,04 l", price: 55 },
      { name: "Fernet Stock Original", volume: "0,04 l", price: 55 },
      { name: "Jägermeister", volume: "0,04 l", price: 69 },
      { name: "Jägermeister Manifest", volume: "0,04 l", price: 89 },
      { name: "Jägermeister Orange", volume: "0,04 l", price: 69 },
      { name: "Jeřabinka", volume: "0,04 l", price: 79 },
      { name: "Mandlička", volume: "0,04 l", price: 79 },
      { name: "Višnička", volume: "0,04 l", price: 79 },
    ],
  },
  {
    id: "bartida",
    title: "Bartida Original likéry a lihoviny",
    icon: "🍒",
    items: [
      { name: "Absinth 70 %", volume: "0,04 l", price: 90 },
      { name: "Absinth Hills", volume: "0,04 l" },
      { name: "Amaretto", volume: "0,04 l" },
      { name: "Amundsen Fusion", volume: "0,04 l", price: 50 },
      { name: "Baileys Original", volume: "0,04 l", price: 59 },
      { name: "Bartida Absinth", volume: "0,04 l", price: 80 },
      { name: "Bartida Hořká", volume: "0,04 l" },
      { name: "Bartida Hruška", volume: "0,04 l" },
      { name: "Bartida Original Čert", volume: "0,04 l", price: 60 },
      { name: "Bartida Original Griotka", volume: "0,04 l", price: 60 },
      { name: "Bartida Original Zelená", volume: "0,04 l", price: 65 },
      { name: "Borghetti Espresso", volume: "0,04 l" },
      { name: "Božkov Modrá", volume: "0,04 l", price: 55 },
      { name: "Crème de la Crème", volume: "0,04 l", price: 75 },
      { name: "Kahlúa", volume: "0,04 l" },
      { name: "Malibu", volume: "0,04 l", price: 65 },
      { name: "Shanky's Whip 33 %", volume: "0,04 l", price: 65 },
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
    id: "vino",
    title: "Víno sudové (Vinařství Krist)",
    icon: "🍷",
    naUvod: true,
    items: [
      { name: "Rozlévané bílé víno (dle nabídky)", volume: "0,2 l", price: 52 },
      { name: "Rozlévané červené víno (dle nabídky)", volume: "0,2 l", price: 52 },
    ],
  },
  {
    id: "sekt",
    title: "Sekt a šumivé víno",
    icon: "🥂",
    items: [
      { name: "Bohemia Sekt", volume: "0,75 l", price: 320 },
      { name: "Prosecco", volume: "0,75 l", price: 450 },
      { name: "Prosecco", volume: "0,1 l", price: 35 },
    ],
  },
  {
    id: "nealko",
    title: "Nealkoholické nápoje",
    icon: "🥤",
    naUvod: true,
    items: [
      { name: "Pepsi Cola", volume: "0,25 l", price: 50 },
      { name: "Mirinda", volume: "0,25 l", price: 50 },
      { name: "Schweppes Tonic", volume: "0,25 l", price: 50 },
      { name: "Džusy Toma (dle nabídky)", volume: "0,25 l", price: 50 },
      { name: "Mattoni jemně perlivá", volume: "0,33 l", price: 50 },
      { name: "Aquila neperlivá", volume: "0,33 l", price: 50 },
      { name: "Domácí limonáda (dle nabídky)", volume: "0,5 l", price: 65 },
      { name: "Red Bull", volume: "0,25 l", price: 69 },
      { name: "Postmix", volume: "0,1 l", price: 15 },
      { name: "Ginger Beer" },
      { name: "Double Dutch Tonic" },
      { name: "Energy drink", volume: "0,1 l" },
    ],
  },
];

// „Doporučujeme“ na úvodní stránce. Odkazuje na položky lístku výše podle kategorie a názvu
// (případně objemu), takže ceny se berou z lístku a nikdy se nerozejdou.
// Výběr změníte úpravou řádků níže; položka, která v lístku není, se jen vynechá.
type Odkaz = [kategorie: string, nazev: string, objem?: string, naWebu?: string];

// Pořadí skupin = pořadí na webu; prvních `doporucujemeVlevo` skupin je v levém sloupci.
const vyber: { title: string; polozky: Odkaz[] }[] = [
  {
    // Nejobjednávanější drinky a dražší speciality. Bourák (signature drink) vždy první.
    title: 'Míchané drinky',
    polozky: [
      ['michane', 'Bourák'],
      ['michane', 'Aperol Spritz'],
      ['michane', 'Mojito'],
      ['michane', 'Long Island Iced Tea'],
      ['michane', 'Piña Colada Kraken'],
      ['michane', 'Fruit Margarita Frozen'],
      ['michane', 'Vesper'],
    ],
  },
  {
    title: 'Pivo z čepu',
    polozky: [
      ['cepovane-pivo', 'Krušovice Bohém', '0,5 l'],
      ['cepovane-pivo', 'Pivní speciál'],
      ['cepovane-pivo', 'Zlatopramen Radler Grep nealko', '0,5 l', 'Radler grep nealko'],
    ],
  },
  {
    title: 'Víno',
    polozky: [
      ['vino', 'Rozlévané bílé víno (dle nabídky)', undefined, 'Bílé víno'],
      ['vino', 'Rozlévané červené víno (dle nabídky)', undefined, 'Červené víno'],
    ],
  },
  {
    title: 'Bez alkoholu',
    polozky: [
      ['mocktail', 'Mojito Virgin'],
      ['nealko', 'Domácí limonáda (dle nabídky)', undefined, 'Domácí limonáda'],
      ['mocktail', 'Bohemian Gin Pink & Tonic', undefined, 'Gin Pink & Tonic nealko'],
      ['nealko', 'Red Bull'],
    ],
  },
];

export const doporucujemeVlevo = 2;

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
