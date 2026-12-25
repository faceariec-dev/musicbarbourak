# Music Bar Bourák – web

Statický web v [Astru](https://astro.build): jednostránkový úvod, celý nápojový lístek (`/napojovy-listek/`), speciální drinky (`/specialni-drinky/`) a generátor letáků (`/generator-letaku/`, samostatná aplikace bez buildu).

## Lokální spuštění

```bash
npm ci
npm run dev        # vývoj na http://localhost:4321/bourak/
npm run build      # statický výstup do dist/
npm run preview    # náhled sestaveného webu
```

## Co kde změnit

| Co | Kde |
|---|---|
| **Nápojový lístek** (kategorie, položky, ceny) a jídelní lístek | `src/data/napoje.ts` – úvod ukáže prvních 5 položek z každé kategorie, celý lístek je na `/napojovy-listek/`. Jídelní lístek (`jidlo`) se zobrazí, jakmile do něj přibude první kategorie. |
| **Akce** | `src/data/akce.ts` – `terminy` jsou akce s datem (po skončení samy zmizí), `pravidelne` je kvíz, disco apod. |
| **Bourák (signature drink)** | `signature` v `src/data/specialni-drinky.ts` (cena i v lístku `napoje.ts`) |
| **Koktejlový lístek** | zatím skrytý: stránka je `src/pages/_specialni-drinky.astro` (podtržítko ji vyřadí z webu). Pro zveřejnění přejmenovat zpět na `specialni-drinky.astro` a vrátit odkazy v `Header.astro`, `Footer.astro` a `napojovy-listek.astro`. Data v `src/data/specialni-drinky.ts`, fotky v `src/assets/drinks/` |
| **Rum týdne** | `src/data/rum-tydne.ts` – řádek s názvem rumu (podle lístku), akční cenou a daty `od`/`do`; seznam speciálních rumů tamtéž |
| **QR kódy** | SVG soubory v `public/qr/` (přihláška na Chytrý kvíz, u akce pole `qr: 'qr/nazev.svg'`). Nový QR kód: libovolný generátor, uložit jako SVG nebo PNG do `public/qr/` |
| **Kontakty, otevírací doba, Facebook/Instagram** | `src/data/site.ts` |
| **Mimořádně zavřeno** (svátky, dovolená) | `zavreno` v `src/data/site.ts` – řádek s daty `od`/`do` a důvodem, upozornění se samo ukáže u otevírací doby a v horní liště a po skončení zmizí |
| **PDF ke stažení** | soubor do `public/pdf/`, řádek do `downloads` v `src/data/site.ts` – odkaz se objeví v kontaktech, v patičce a u lístku |
| **Prostory a služby** | `src/data/prostory.ts` |
| **Vzhled** | `src/styles/style.css` (původní design), `src/styles/extra.css` (doplňky) |

Nápojový lístek se dá vytisknout nebo uložit jako PDF přímo z prohlížeče (tlačítko na stránce lístku, tiskový styl je připravený).

## Kam s novinkami

| Novinka | Web | Sociální sítě |
|---|---|---|
| Koncert, veřejný nebo speciální kvíz | ano – řádek do `terminy` v `src/data/akce.ts` (s plakátem), po akci sám zmizí | ano |
| Nový drink nebo nový alkohol v nabídce | ano – řádek do lístku (`napoje.ts`), u drinku i do `specialni-drinky.ts` s `novinka: true` | ano |
| Reklama dodavatele, akce 2+1, „v pátek za 39 Kč“ | ne – platí krátce a rychle by zastarala | ano |
| Soukromá akce se speciálním menu | ne – na webu je jen obecná nabídka „Oslavy a firemní akce“ | ne |

Po změně ve výchozí větvi se web na https://www.barbourak.cz nasadí sám (workflow `Deploy www.barbourak.cz`, jde spustit i ručně přes Actions → Run workflow).

## Rezervace

Telefon je hlavní cesta. Formulář pro oslavy a firemní akce zatím otevře e-mail návštěvníka s předvyplněnou zprávou na `musicbarbourak@seznam.cz` – nepotřebuje server. Až bude jasný hosting, dá se přepnout na odesílání přes PHP jako u Penzionu 48.

## Adresa webu

Výchozí nastavení počítá s podsložkou `https://www.pension48.cz/bourak/`. Pro vlastní doménu stačí při buildu nastavit:

```bash
SITE=https://www.vase-domena.cz BASE=/ npm run build
```

## Nasazení na FORPSI

Web běží na `https://www.pension48.cz/bourak/`. Nasazuje se ručně v GitHubu: **Actions → Deploy to FORPSI → Run workflow** (vyberte větev, ze které se má web sestavit).

Workflow web sestaví (`npm run build`), hotovou složku `dist/` uloží do větve `forpsi-web` a server na FORPSI si ji přes SSH stáhne do `/www/bourak`. Potřebuje v nastavení repozitáře secrets `FORPSI_HOST`, `FORPSI_USER` a `FORPSI_SSH_KEY`. Větev `forpsi-web` se přepisuje při každém nasazení, ručně do ní nic nepište.
