import type { Landing } from '@/lib/seoLandings';

/**
 * Landings del Tió de Nadal (catalán) y de Olentzero (euskera). BORRADOR: necesitan revisión de una persona nativa antes de publicarse en producción.
 * El panel de los padres sigue en castellano, y el texto lo dice con honestidad.
 */
const CA_NOAPP = 'No. Tot funciona des del navegador del mòbil, la tauleta o l’ordinador, amb un enllaç. Si vols, pots afegir-lo a la pantalla d’inici per obrir-lo com una app.';
const CA_SAFE = 'Només demanem el nom de pila del teu fill o filla: mai cognoms, adreça ni telèfon. No hi ha comptes ni contrasenyes: el portal s’obre amb un enllaç privat que només té qui tu triïs. La conversa s’esborra sola als 45 dies, o passades les festes si és més tard, i tu pots esborrar-la abans.';
const CA_PANEL = 'Des del teu. Tens un tauler privat amb la conversa en directe i respons com el personatge, amb text, foto o vídeo. El tauler dels pares es mostra en castellà. El teu fill o filla fa servir el seu propi enllaç al seu mòbil o tauleta.';
const EU_NOAPP = 'Ez. Dena telefonoaren, tabletaren edo ordenagailuaren nabigatzailetik dabil, esteka batekin. Nahi baduzu, hasierako pantailara gehi dezakezu aplikazio bat bezala irekitzeko.';
const EU_SAFE = 'Zure seme-alabaren izena soilik eskatzen dugu: inoiz ez abizenak, helbidea edo telefonoa. Ez dago konturik ez pasahitzik: ataria zuk aukeratzen duzun pertsonek soilik duten esteka pribatu batekin irekitzen da. Elkarrizketa bere kabuz ezabatzen da 45 egunera, edo jaiak amaitutakoan hori geroagokoa bada, eta zuk lehenago ezaba dezakezu.';
const EU_PANEL = 'Zeure telefonotik. Panel pribatu bat duzu elkarrizketa zuzenean ikusteko, eta pertsonaia gisa erantzuten duzu, testuarekin, argazkiekin edo bideoekin. Gurasoen panela gaztelaniaz ikusten da. Zure seme-alabak bere esteka erabiltzen du bere telefonoan edo tabletan.';

export const CAEU_LANDINGS: Record<'tio-de-nadal-ca' | 'olentzero-eu', Landing> = {
  'tio-de-nadal-ca': {
    id: 'tio-de-nadal-ca',
    story: { title: 'La història del Tió de Nadal', paragraphs: [
      'El Tió és un tronc de fusta amb una cara pintada i una manteta, que les famílies catalanes cuiden durant el mes de desembre. Cada dia li donen de menjar, i la nit de Nadal els nens i les nenes el colpegen amb un bastó mentre canten la cançó tradicional perquè «cagui» torrons, avellanes i caramels.',
      'La tradició és antiga i molt arrelada a les comarques de Girona i a tot Catalunya. Ara el Tió també escriu als nens i nenes: els parla pel seu nom, els explica què ha fet durant la nit i els deixa un missatge per al dia de Nadal.'
    ] },
    lang: 'ca',
    path: '/ca/xat-tio-de-nadal',
    related: [],
    characterId: 'tio_nadal',
    short: 'Tió de Nadal',
    title: 'Xat amb el Tió de Nadal en català',
    description: 'El Tió de Nadal escriu al teu fill o filla pel seu nom: li demana menjar, una manteta i la cançó de sempre. Xat privat, en català. Gratis de moment.',
    h1: 'Xateja amb el Tió de Nadal: el tronc que caga regals',
    lead: 'Quan arriba el desembre, el Tió necessita afecte: menjar, una manteta i, per Nadal, la cançó de sempre. Amb aquest xat privat, el teu fill o filla obre el seu enllaç i el Tió li escriu pel seu nom, en català. Tu decideixes què li diu i quan. Sense descarregar res.',
    who: 'el Tió de Nadal',
    steps: [
      ['Crea el seu portal', 'Escriu només el nom de pila del teu fill o filla i tria el Tió de Nadal. Tarda un minut.'],
      ['Dona-li el seu enllaç privat', 'És un enllaç només seu: obre’l al seu mòbil o tauleta i el Tió el saluda pel seu nom.'],
      ['Respon com el Tió', 'Des del teu tauler veus la conversa i respons amb text, fotos o vídeo. Si no saps què dir, tens idees de missatges per a cada moment.'],
    ],
    chat: [
      { from: 'personaje', text: 'Hola, Pau! Sóc el Tió de Nadal. Fa estona que tinc la panxa buida... Em donaries una mica de menjar?' },
      { from: 'ninio', text: 'És clar! Què vols?' },
      { from: 'personaje', text: 'Unes engrunes de pa i unes pells de mandarina m’agraden molt. I tapa’m amb una manteta, que fa molt de fred.' },
    ],
    ideas: [
      { situation: 'Primera salutació', text: 'Hola, [Nom]! Sóc el Tió de Nadal i acabo d’arribar a casa teva. M’ajudes a cuidar-me aquests dies?' },
      { situation: 'Hora de menjar', text: 'Tinc molta gana, [Nom]. Em deixes una mica de pa, mandarina o torró al meu plat?' },
      { situation: 'La manteta', text: 'Aquesta nit fa molt de fred, [Nom]. Em podries tapar amb una manteta perquè no m’encomani un refredat?' },
      { situation: 'La cançó', text: 'Ja és Nadal, [Nom]! Canta amb mi la cançó i dona’m cops de bastó. Ja veuràs quines sorpreses!' },
    ],
    extra: {
      title: 'Una tradició catalana per cuidar i cantar',
      text: 'El Tió de Nadal és una tradició de Catalunya: se li dona menjar, se’l tapa amb una manta i, per Nadal, se li canta perquè deixi els regals. En crear el portal pots triar que parli al teu fill o filla en català o en castellà.',
    },
    faq: [
      { q: 'Com es parla amb el Tió de Nadal per xat?', a: 'Crea el portal del teu fill o filla, tria el Tió de Nadal i dona-li el seu enllaç privat. El Tió li escriu pel seu nom i li respon al xat, en temps real.' },
      { q: 'Pot escriure en català?', a: 'Sí. En crear el portal pots triar entre català i castellà.' },
      { q: 'És gratis el xat amb el Tió de Nadal?', a: '__FREE__' },
      { q: 'He de descarregar alguna app?', a: CA_NOAPP },
      { q: 'És segur per al meu fill?', a: CA_SAFE },
      { q: 'Des de quin mòbil responc jo?', a: CA_PANEL },
    ],
  },
  'olentzero-eu': {
    id: 'olentzero-eu',
    lang: 'eu',
    path: '/eu/olentzero-txata',
    related: [],
    characterId: 'olentzero',
    short: 'Olentzero',
    title: 'Olentzerorekin txata euskaraz',
    description: 'Olentzerok zure seme-alabari idazten dio izenez: mendian ikatza prestatzen ari da eta Gabon gauean jaitsiko da. Txat pribatua, euskaraz. Oraingoz doan.',
    h1: 'Olentzerorekin txateatu: mendiko ikazkina zure etxera iristen da',
    lead: 'Zure seme-alabak bere esteka pribatua irekitzen du eta Olentzero zain du: izenez agurtzen du, mendiko bidaiaz hitz egiten dio eta unean erantzuten dio. Zuk erabakitzen duzu zer esaten duen eta noiz. Ezer deskargatu gabe.',
    who: 'Olentzero',
    steps: [
      ['Sortu bere ataria', 'Idatzi zure seme-alabaren izena bakarrik eta aukeratu Olentzero. Minutu bat behar da.'],
      ['Eman bere esteka pribatua', 'Berea bakarrik den esteka bat da: ireki bere telefonoan edo tabletan eta Olentzerok izenez agurtuko du.'],
      ['Erantzun Olentzero bezala', 'Zure paneletik elkarrizketa ikusten duzu eta testuarekin, argazkiekin edo bideoekin erantzuten duzu. Zer esan ez badakizu, une bakoitzerako mezu-ideiak dituzu.'],
    ],
    chat: [
      { from: 'personaje', text: 'Kaixo, Ane! Olentzero naiz, ikazkina. Mendian nago, Gabon gaueko ikatza eta opariak prestatzen. Nola portatu zara aurten?' },
      { from: 'ninio', text: 'Oso ondo! Nire etxera etorriko zara?' },
      { from: 'personaje', text: 'Jakina. Gaua iristen denean jaitsiko naiz menditik. Utzi leihoa itxita, hotza sar ez dadin.' },
    ],
    ideas: [
      { situation: 'Lehen agurra', text: 'Kaixo, [Izena]! Olentzero naiz, ikazkina. Gabon gauean jaisten naiz menditik, eta bidean jarri aurretik agurtu nahi zintudan.' },
      { situation: 'Ondo portatzeko', text: 'Mendian kontatu didate etxean lagundu duzula, [Izena]. Ikazkin bati horrek poztasun handia ematen dio.' },
      { situation: 'Gabon gauerako', text: 'Gaur gauean zakuarekin jaisten naiz menditik, [Izena]. Lo ondo egin, opariak zu ametsetan zaudela iristen baitira!' },
      { situation: 'Eguberri goizean', text: 'Eguberri on, [Izena]! Atzo gauean zure etxetik pasatu nintzen eta zerbait utzi nizun. Begiratu al duzu jada?' },
    ],
    extra: {
      title: 'Hemengo tradizioa, zure hizkuntzan',
      text: 'Olentzero oso maitatua da Euskal Herrian. Ataria sortzean, zure seme-alabari euskaraz edo gaztelaniaz hitz egitea aukera dezakezu. Atea jaien garai osoan irekita dago.',
    },
    faq: [
      { q: 'Nola hitz egiten da Olentzerorekin txatean?', a: 'Sortu zure seme-alabaren ataria, aukeratu Olentzero eta eman bere esteka pribatua. Olentzerok izenez idazten dio eta txatean erantzuten dio, denbora errealean.' },
      { q: 'Euskaraz idatz diezaioke?', a: 'Bai. Ataria sortzean euskara eta gaztelania artean aukera dezakezu.' },
      { q: 'Olentzerorekin txateatzea doakoa al da?', a: '__FREE__' },
      { q: 'Aplikaziorik deskargatu behar dut?', a: EU_NOAPP },
      { q: 'Seguru al dago nire seme-alabarentzat?', a: EU_SAFE },
      { q: 'Zein telefonotatik erantzuten dut nik?', a: EU_PANEL },
    ],
  },
};
