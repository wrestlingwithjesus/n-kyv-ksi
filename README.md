# OMA SUUNTA

Yhden sivun myyntisivusto. Toteutettu Astrolla: valmis sivusto on tavallista HTML:ää, CSS:ää ja kuvia.

## Muokkaaminen

Lähes kaikki vaihdettava on tiedostossa **`src/tiedot.ts`**.

| Mitä | Kenttä |
| --- | --- |
| Nimi, Y-tunnus, oma tarina | `nimi`, `yTunnus`, `tarina` |
| Hinta ja sen nimi | `hinta`, `hinnanNimi` |
| Arvonlisäveromerkintä | `alvMerkinta` |
| Varaus ja yhteys | `varauslinkki`, `sahkoposti`, `puhelin` |
| Tapaamispaikka ja etätapaaminen | `tapaamispaikka` |
| Verkko-osoite | `verkkoOsoite` |
| Usein kysytyt kysymykset | `kysymykset` |

- **Oma kuva:** tallenna pystykuva nimellä `src/assets/oma-kuva.jpg`. Se tulee sivulle itsestään.
- **Muut tekstit:** jokaisella osiolla on oma tiedosto kansiossa `src/components`.
- **Värit ja fontit:** `src/styles/tyyli.css`, tiedoston alku.
- **Jakokuva:** `public/og-kuva.jpg`.

## Luonnos ja julkaisu

Kun `luonnos` on `true`, puuttuvat tiedot näkyvät katkoviivalla merkittyinä ja hakukoneita pyydetään ohittamaan sivu.
Ennen julkaisua:

1. Täytä vähintään yksi näistä: `varauslinkki`, `sahkoposti`, `puhelin`.
2. Täytä `verkkoOsoite`, `nimi` ja `alvMerkinta`.
3. Vaihda `luonnos: false`.

Jos yhteystapa puuttuu, julkaisuversion rakentaminen pysähtyy virheeseen. Näin sivu ei voi mennä julki ilman toimivaa varauspainiketta.

## Komennot

```bash
npm install
npm run dev      # muokkaus, http://localhost:4321
npm run build    # valmis sivusto kansioon dist/
npm run check    # tarkistaa tiedostot
```

Kansion `dist/` voi viedä mihin tahansa webhotelliin verkkotunnuksen juureen tai julkaista esimerkiksi Netlifyssa, Vercelissä tai Cloudflare Pagesissa.

## Kuvat ja fontit

Kuvien sävyjä ja rajausta on muokattu, ja menetelmäkuviin on lisätty sumu. Kuvaajat mainitaan sivun alaosassa, koska lisenssi edellyttää sitä. Muokatut kuvat ovat käytettävissä samalla lisenssillä. Lähde: Ubuntun `ubuntu-wallpapers`-paketit.

| Tiedosto | Teos ja tekijä | Lisenssi |
| --- | --- | --- |
| `hero-sumuinen-metsa.jpg`, `public/og-kuva.jpg` | Foggy Forest, Jake Stewart | CC BY-SA 3.0 |
| `usvainen-pelto.jpg` | Winter Fog, Daniel Vesterskov | CC BY-SA 3.0 |
| `menetelma-*.jpg` | DSC2943, kcpru | CC BY-SA 4.0 |
| `laakso.jpg` | Salcanta, Peru, Life Nomadic | CC BY-SA 3.0 |

Fontit: Newsreader ja Hanken Grotesk, SIL Open Font License (`src/fonts/LICENSE-*`). Fontit ladataan omalta palvelimelta.
