/**
 * OMA SUUNTA – KAIKKI MUOKATTAVAT TIEDOT
 * ---------------------------------------------------------------
 * Tämä on ainoa tiedosto, jota tarvitset perustietojen vaihtamiseen.
 * Muuta vain lainausmerkkien sisällä olevaa tekstiä.
 * `null` tarkoittaa: tietoa ei ole vielä annettu.
 *
 * Puuttuva tieto näkyy sivulla katkoviivalla merkittynä muistutuksena,
 * kun `luonnos` on true. Kun `luonnos` on false, puuttuvat kohdat
 * jäävät kokonaan pois eikä kävijä näe niitä.
 */

export interface Tiedot {
  luonnos: boolean;
  verkkoOsoite: string | null;
  nimi: string | null;
  yTunnus: string | null;
  hinta: number;
  hinnanNimi: string;
  alvMerkinta: string | null;
  kesto: string;
  varauslinkki: string | null;
  sahkoposti: string | null;
  puhelin: string | null;
  tapaamispaikka: string | null;
  tarina: string[];
  some: { nimi: string; osoite: string }[];
}

export const tiedot: Tiedot = {
  // Vaihda arvoksi false juuri ennen julkaisua.
  // Luonnos näyttää muistutukset ja pyytää hakukoneita ohittamaan sivun.
  luonnos: true,

  // Sivuston lopullinen osoite, esim. 'https://www.omaosoitteesi.fi'
  verkkoOsoite: null,

  // --- SINÄ ---
  nimi: null, // esim. 'Etunimi Sukunimi'
  yTunnus: null, // esim. '1234567-8'

  // Oma tarinasi. Jokainen lainausmerkeissä oleva teksti on yksi kappale:
  // tarina: ['Ensimmäinen kappale.', 'Toinen kappale.'],
  tarina: [],

  // Oma kuva: tallenna se nimellä src/assets/oma-kuva.jpg
  // (myös .png ja .webp käyvät). Kuva tulee sivulle itsestään.

  // --- PALVELU ---
  hinta: 159, // euroa, pelkkä numero
  hinnanNimi: 'Pilottihinta',
  alvMerkinta: null, // vahvista kirjanpitäjältä, esim. 'Hinta sisältää arvonlisäveron.'
  kesto: '90\u00a0minuuttia',

  // --- YHTEYS JA VARAAMINEN ---
  // Riittää, että täytät yhden. Jos varauslinkki on annettu, se on pääpainike.
  varauslinkki: null, // esim. Calendly-, Vello- tai Google-kalenterin varaussivu
  sahkoposti: null, // esim. 'sina@omaosoitteesi.fi'
  puhelin: null, // esim. '+358 40 123 4567'

  // Missä tapaatte ja onnistuuko etänä? Teksti näkyy myös kysymyksissä.
  tapaamispaikka: null,

  // esim. [{ nimi: 'LinkedIn', osoite: 'https://www.linkedin.com/in/...' }]
  some: [],
};

/** Usein kysytyt kysymykset. Jos vastaus on null, se odottaa sinulta tekstiä. */
export const kysymykset: { kysymys: string; vastaus: string | null; ohje?: string }[] = [
  {
    kysymys: 'Kenelle OMA SUUNTA sopii?',
    vastaus:
      'Ennen kaikkea kokeneelle yrittäjälle, joka on ammatillisessa käännekohdassa. Olet jo rakentanut jotakin, mutta vanha tapa tehdä työtä ei enää tunnu omalta. Palvelu sopii myös kokeneelle asiantuntijalle, joka on uuden vaiheen kynnyksellä.',
  },
  {
    kysymys: 'Entä jos en tiedä, mitä haluan?',
    vastaus:
      'Silloin olet oikeassa paikassa. Sinun ei tarvitse tietää etukäteen, mitä haluat tehdä seuraavaksi. Lähdemme siitä, missä olet nyt ja mitä sinussa jo on.',
  },
  {
    kysymys: 'Pitääkö minun olla yrittäjä?',
    vastaus:
      'Ei. Palvelu on suunniteltu ensisijaisesti yrittäjille, mutta sama kysymys seuraavasta suunnasta tulee vastaan myös kokeneille asiantuntijoille ja ammattilaisille.',
  },
  {
    kysymys: 'Mitä 90 minuutin tapaamisessa tapahtuu?',
    vastaus:
      'Etenemme kolmessa vaiheessa. Ensin katsomme nykyistä tilannettasi, kokemuksiasi ja vahvuuksiasi. Sitten tunnistamme, mikä on sinulle merkityksellistä ja mistä olisi aika päästää irti. Lopuksi valitsemme yhden tärkeän suunnan ja kolme konkreettista askelta.',
  },
  {
    kysymys: 'Mitä saan tapaamisen jälkeen?',
    vastaus:
      'Saat henkilökohtaisen Oman suunnan kartan ja kolme konkreettista seuraavaa askelta. Niihin voit palata, kun arki vie taas mukanaan.',
  },
  {
    kysymys: 'Voiko tapaamisen toteuttaa etänä?',
    vastaus: tiedot.tapaamispaikka,
    ohje: 'Kerro, missä tapaatte ja onnistuuko etätapaaminen: src/tiedot.ts → tapaamispaikka',
  },
  {
    kysymys: 'Onko tämä valmennusta vai konsultointia?',
    vastaus:
      'Tärkeintä on, mitä siinä tapahtuu. En anna valmista ratkaisua enkä kerro, kuka sinun pitäisi olla. Autan sinua näkemään omat vahvuutesi ja valitsemaan itse suunnan, joka tuntuu oikealta.',
  },
  {
    kysymys: 'Miten varaan ajan?',
    vastaus:
      'Sivun lopusta löydät yhteystavat. Voit kertoa muutamalla lauseella, missä olet nyt, mutta mitään ei tarvitse valmistella etukäteen.',
  },
];

/* ---- Tästä alaspäin ei tarvitse muuttaa mitään. ---- */

export const hintaTeksti = `${new Intl.NumberFormat('fi-FI').format(tiedot.hinta)}\u00a0€`;

const viesti = [
  'Hei!',
  '',
  'Olen kiinnostunut OMA SUUNTA -tapaamisesta.',
  '',
  'Tilanteeni lyhyesti:',
  '',
  'Minulle sopivia aikoja:',
  '',
].join('\r\n');

export const sahkopostilinkki = tiedot.sahkoposti
  ? `mailto:${tiedot.sahkoposti}?subject=${encodeURIComponent('OMA SUUNTA – oma kirkastushetki')}&body=${encodeURIComponent(viesti)}`
  : null;

export const puhelinlinkki = tiedot.puhelin ? `tel:${tiedot.puhelin.replace(/[^+\d]/g, '')}` : null;

/** Pääpainikkeen kohde: varauslinkki, sitten sähköposti, sitten puhelin. */
export const varauskohde = tiedot.varauslinkki ?? sahkopostilinkki ?? puhelinlinkki;

if (!tiedot.luonnos && !varauskohde) {
  throw new Error('Yhteystapa puuttuu: täytä src/tiedot.ts-tiedostoon varauslinkki, sahkoposti tai puhelin ennen julkaisua.');
}
