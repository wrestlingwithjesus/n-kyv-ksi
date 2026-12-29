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
      'Kokeneelle yrittäjälle, joka haluaa selkeyttää työnsä tai yrittäjyytensä seuraavaa vaihetta. Voit olla muutoksen keskellä tai haluta pysähtyä suunnittelemaan tulevaa, vaikka kaikki olisi jo hyvin.',
  },
  {
    kysymys: 'Entä jos en tiedä, mitä haluan?',
    vastaus:
      'Se on täysin hyvä lähtökohta. Sinun ei tarvitse tietää etukäteen, mitä haluat tehdä seuraavaksi. Tutkimme tilannettasi, osaamistasi ja mahdollisuuksiasi yhdessä.',
  },
  {
    kysymys: 'Pitääkö minun olla yrittäjä?',
    vastaus:
      'OMA SUUNTA on suunniteltu kokeneille yrittäjille, jotka haluavat pohtia työnsä tai yrittäjyytensä seuraavaa vaihetta.',
  },
  {
    kysymys: 'Mitä 90 minuutin tapaamisessa tapahtuu?',
    vastaus:
      'Aloitamme nykyisestä tilanteestasi ja tavoitteestasi, tunnistamme osaamisesi ja vahvuutesi, tutkimme toiveitasi ja mahdollisuuksia sekä kirkastamme yhden lupaavan suunnan. Lopuksi muodostamme kolme konkreettista seuraavaa askelta ja sovimme ensimmäisen askeleen ajankohdan.',
  },
  {
    kysymys: 'Mitä saan tapaamisen jälkeen?',
    vastaus:
      'Saat yhden sivun OMA SUUNTA -kartan, selkeämmän näkemyksen siitä, mitä haluat seuraavaksi tavoitella, yhden valitun suunnan tai lupaavan vaihtoehdon, kolme konkreettista toimenpidettä sekä ensimmäisen askeleen ja sen ajankohdan.',
  },
  {
    kysymys: 'Voiko tapaamisen toteuttaa etänä?',
    vastaus: tiedot.tapaamispaikka,
    ohje: 'Kerro, missä tapaatte ja onnistuuko etätapaaminen: src/tiedot.ts → tapaamispaikka',
  },
  {
    kysymys: 'Onko tämä valmennusta vai konsultointia?',
    vastaus:
      'Kyse on ohjatusta kirkastusprosessista. En anna valmista ratkaisua, vaan autan sinua tunnistamaan osaamisesi, tutkimaan vaihtoehtoja ja tekemään oman perustellun valintasi.',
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
