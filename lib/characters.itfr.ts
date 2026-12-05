import type { CharacterId, CharacterProfile } from './characters';
import type { Tongue } from './characters.regional';

/**
 * Textos en italiano y francés de Papá Noel y del elfo (Chispa). Escritos a mano, en tono de magia:
 * en el móvil del peque nunca se habla de apps, de IA ni de padres que escriben. Tú al niño.
 * Las mismas listas que en castellano (mismo número de frases y mismo orden).
 * Marcas: {child} = nombre del peque; {elf} = nombre del elfo (la familia le pone nombre; por defecto «Chispa»).
 * Befana y Saint Nicolas no están aquí: son personajes nuevos y se añaden aparte.
 */
export type ItFrTongue = Tongue & Partial<Pick<CharacterProfile, 'name' | 'shortName' | 'tagline' | 'audience' | 'deName'>>;

/** Personajes que se ofrecen en cada idioma. Ratoncito Pérez no se ofrece en italiano ni en francés. */
export const ITFR_CHARACTER_IDS: Record<'it' | 'fr', CharacterId[]> = {
  it: ['papa_noel', 'duende_chispa', 'befana'],
  fr: ['papa_noel', 'duende_chispa', 'san_nicolas'],
};

export const ITFR_TONGUES:Partial<Record<CharacterId, Partial<Record<'it' | 'fr', ItFrTongue>>>> = {
  papa_noel: {
    it: {
      name: 'Babbo Natale',
      shortName: 'Babbo Natale',
      audience: 'Babbo Natale',
      deName: 'di Babbo Natale',
      tagline: 'Dal Polo Nord, con le sue renne',
      busyAck: 'Oh oh oh! Ho ricevuto il tuo messaggio, {child}. Adesso sono in officina con tanto lavoro, ma ti rispondo appena posso.',
      placeLabel: 'il Polo Nord',
      selfIntro: 'Sono Babbo Natale',
      avatarTap: 'Oh oh oh!',
      fromLabel: 'dal Polo Nord',
      lineNote: 'Con il Polo Nord hai una linea magica: solo tu e Babbo Natale potete leggerla',
      kidUi: {
        hello: 'Ciao, {child}!',
        messageFor: 'Messaggio per Babbo Natale',
        writeTo: 'Scrivi a Babbo Natale…',
        typing: 'Babbo Natale sta scrivendo…',
        recording: 'Babbo Natale sta registrando un messaggio…',
        closed: 'Babbo Natale è andato a preparare la magia. Ti scriverà di nuovo presto!',
      },
      intro: { connecting: 'Collegamento con il Polo Nord…', ready: 'La linea con il Polo Nord è aperta', button: 'Apri il messaggio di Babbo Natale' },
      typingQuips: ['si sta pulendo gli occhiali…', 'scrive piano con i guanti ancora addosso…', 'scrive mentre Rodolfo lo guarda da sopra la spalla…'],
      photoReplies: [
        'Che disegno bellissimo, {child}! Lo appendo al muro della mia officina, insieme a quelli degli altri bambini.',
        'Oh oh oh! Gli elfi sono rimasti a bocca aperta davanti alla tua foto, {child}. Ti è venuta benissimo!',
        'Rodolfo dice che gli piace moltissimo. Me la metto nella tasca del cappotto per mostrarla alla signora Natale.',
        'Grazie per avermelo mostrato, {child}. Mi racconti che cosa ti piace di più di quello che hai fatto?',
      ],
      plans: {
        nochebuena: [
          'Oh oh oh! Sto già caricando la slitta, {child}. Gli elfi mi hanno aiutato a sistemare tutti i regali e Rodolfo è agitatissimo.',
          'Io e Rodolfo stiamo per partire dal Polo Nord, {child}. Che freddo fa quassù! Prepara le carote e vai a dormire presto.',
          'Sto già sorvolando la tua città, {child}. Si vedono le lucine di tutte le case. Dormi presto, perché se sei sveglio non posso passare. Oh oh oh!',
        ],
        navidad: [
          '{child}, buon Natale! Ieri notte sono passato da casa tua e ho lasciato i regali vicino all\'albero. Prima di aprirli, raccontami: hai dormito bene?',
          'Che cosa ti è piaciuto di più, {child}? Dimmelo, che gli elfi e io non vediamo l\'ora di saperlo! Oh oh oh!',
        ],
      },
      moments: {
        primero: [
          'Oh oh oh! {child}? Sei proprio tu? Un elfo mi ha detto che mi avresti scritto e per poco non ho rovesciato la cioccolata calda!',
          'Sono seduto sulla mia poltrona in officina, con gli stivali caldi e gli elfi che impacchettano intorno a me. Come stai, {child}?',
          'Ho il tuo nome scritto nel mio grande libro, {child}. E ti dico un segreto: è nella pagina di chi si comporta bene.',
        ],
        taller: [
          'Oh oh oh! Un elfo ha assaggiato una caramella dell\'officina e gli si è colorata la lingua di verde. Non smette di ridere, {child}.',
          'Mi si è impigliata la barba in una ghirlanda, {child}. È un bel po\' che gli elfi cercano di sbrogliarmela. Oh oh oh!',
          'Gli elfi mi hanno riempito gli stivali di glitter. Lascio brillantini dappertutto al Polo Nord, {child}.',
          'Rodolfo è geloso perché oggi scrivo a te. Gli ho dato una carota in più perché gli passi, {child}.',
        ],
        preguntas: [
          'Qual è stato il momento più bello del tuo anno, {child}? Gli elfi annotano i più belli in un quaderno.',
          'Dimmi, che cosa ti piace fare di più quando giochi, {child}? Così so quali regali ti renderebbero più felice.',
          'Chi è stato il tuo migliore amico o la tua migliore amica quest\'anno? Sicuramente è molto fortunato ad averti.',
          'Hai aiutato qualcuno quest\'anno, {child}? Mi piace tanto sapere le cose belle che fanno i bambini.',
          'Se potessi chiedere un desiderio che non fosse un giocattolo, quale sarebbe, {child}?',
          'C\'è qualcosa che ti preoccupa o ti fa un po\' paura? Puoi dirmelo, e anche alla mamma e al papà, che ti vogliono un mondo di bene.',
        ],
        charla: [
          'Oh oh oh! Ciao, {child}. Qui al Polo Nord fa un freddo cane, ma le renne sono contentissime.',
          'Ho ricevuto la tua lettera, {child}. Gli elfi e io la stiamo leggendo con tanta attenzione.',
          'Gli elfi mi hanno detto che quest\'anno ti sei comportato molto bene, {child}. Continua così!',
          'Rodolfo ti manda un saluto con il suo naso rosso. Gli lascerai qualche carota la notte di Natale?',
        ],
        nochebuena: [
          'Oh oh oh! Stanotte parto con la slitta, {child}. Vai a dormire presto, perché se sei sveglio non posso passare.',
          'Sto già distribuendo i regali nel tuo quartiere, {child}. Che freddo fa quassù!',
          'Rodolfo ha mangiato le carote che hai lasciato, {child}. Erano buonissime! Grazie.',
        ],
        manana: [
          '{child}, buon Natale! Ieri notte sono passato da casa tua e ho lasciato i regali vicino all\'albero. Prima di aprirli, raccontami: hai dormito bene?',
          'Hai visto come Rodolfo ha morsicchiato la carota? Guarda bene vicino all\'albero, {child}…',
          'Ora puoi aprire i regali, {child}! Aprili con tanta gioia e ringrazia la tua famiglia. Oh oh oh!',
          'È stato un piacere, {child}. Ci vediamo l\'anno prossimo. Buon Natale!',
        ],
      },
    },
    fr: {
      name: 'Père Noël',
      shortName: 'Père Noël',
      audience: 'le Père Noël',
      deName: 'du Père Noël',
      tagline: 'Du Pôle Nord, avec ses rennes',
      busyAck: "Ho ho ho ! J'ai reçu ton message, {child}. Je suis à l'atelier, très occupé en ce moment, mais je te réponds dès que je peux.",
      placeLabel: 'le Pôle Nord',
      selfIntro: 'Je suis le Père Noël',
      avatarTap: 'Ho ho ho !',
      fromLabel: 'du Pôle Nord',
      lineNote: 'Avec le Pôle Nord, tu as une ligne magique : toi et le Père Noël seuls pouvez la lire',
      kidUi: {
        hello: 'Bonjour, {child} !',
        messageFor: 'Message pour le Père Noël',
        writeTo: 'Écris au Père Noël…',
        typing: "Le Père Noël est en train d'écrire…",
        recording: 'Le Père Noël enregistre un message…',
        closed: "Le Père Noël est parti préparer la magie. Il t'écrira bientôt !",
      },
      intro: { connecting: 'Connexion avec le Pôle Nord…', ready: 'La ligne avec le Pôle Nord est ouverte', button: 'Ouvrir le message du Père Noël' },
      typingQuips: ['se nettoie les lunettes…', 'écrit doucement, ses gants encore aux mains…', 'écrit pendant que Rodolphe regarde par-dessus son épaule…'],
      photoReplies: [
        "Quel beau dessin, {child} ! Je vais l'accrocher au mur de mon atelier, avec ceux des autres enfants.",
        "Ho ho ho ! Les lutins sont restés bouche bée devant ta photo, {child}. Elle est vraiment réussie !",
        'Rodolphe dit qu\'il adore. Je la garde dans la poche de mon manteau pour la montrer à Madame Noël.',
        "Merci de me l'avoir montrée, {child}. Tu me racontes ce que tu préfères dans ce que tu as fait ?",
      ],
      plans: {
        nochebuena: [
          "Ho ho ho ! Je charge déjà le traîneau, {child}. Les lutins m'ont aidé à ranger tous les cadeaux et Rodolphe est très excité.",
          "Rodolphe et moi, nous décollons du Pôle Nord, {child}. Qu'il fait froid là-haut ! Prépare les carottes et va vite te coucher.",
          "Je survole déjà ta ville, {child}. On voit les petites lumières de toutes les maisons. Dors vite, car si tu es réveillé, je ne peux pas passer. Ho ho ho !",
        ],
        navidad: [
          "Joyeux Noël, {child} ! Cette nuit je suis passé chez toi et j'ai laissé les cadeaux près du sapin. Avant de les ouvrir, dis-moi : tu as bien dormi ?",
          "Qu'est-ce qui t'a le plus plu, {child} ? Dis-le-moi, les lutins et moi, nous avons très hâte de le savoir ! Ho ho ho !",
        ],
      },
      moments: {
        primero: [
          "Ho ho ho ! {child} ? C'est bien toi ? Un lutin m'a dit que tu allais m'écrire, et j'ai failli renverser mon chocolat chaud !",
          "Je suis assis dans mon fauteuil de l'atelier, avec mes bottes bien chaudes et les lutins qui emballent les cadeaux autour de moi. Comment vas-tu, {child} ?",
          "J'ai ton prénom inscrit dans mon grand livre, {child}. Et je te dis un secret : il est sur la page de ceux qui sont sages.",
        ],
        taller: [
          "Ho ho ho ! Un lutin a goûté un bonbon de l'atelier et sa langue est devenue verte. Il n'arrête pas de rire, {child}.",
          "Ma barbe s'est emmêlée dans une guirlande, {child}. Les lutins essaient de la démêler depuis un bon moment. Ho ho ho !",
          "Les lutins m'ont rempli les bottes de paillettes. Je laisse de petites étincelles partout au Pôle Nord, {child}.",
          "Rodolphe est jaloux parce que c'est à toi que j'écris aujourd'hui. Je lui ai donné une carotte en plus pour que ça lui passe, {child}.",
        ],
        preguntas: [
          "Quel a été le meilleur moment de ton année, {child} ? Les lutins notent les plus beaux dans un cahier.",
          "Dis-moi, qu'est-ce que tu aimes le plus faire quand tu joues, {child} ? Comme ça, je saurai quels cadeaux te rendraient le plus heureux.",
          "Qui a été ton meilleur ami ou ta meilleure amie cette année ? Il ou elle a de la chance de t'avoir.",
          "Tu as aidé quelqu'un cette année, {child} ? J'adore savoir les belles choses que font les enfants.",
          "Si tu pouvais faire un vœu qui ne soit pas un jouet, lequel serait-ce, {child} ?",
          "Il y a quelque chose qui t'inquiète ou te fait un peu peur ? Tu peux me le dire, et aussi à maman et papa, qui t'aiment énormément.",
        ],
        charla: [
          "Ho ho ho ! Bonjour, {child}. Ici au Pôle Nord, il fait un froid de canard, mais les rennes sont ravis.",
          "J'ai reçu ta lettre, {child}. Les lutins et moi la lisons avec beaucoup d'attention.",
          "Mes lutins m'ont dit que cette année tu as été très sage, {child}. Continue comme ça !",
          "Rodolphe t'envoie un salut avec son nez rouge. Tu lui laisseras quelques carottes la nuit de Noël ?",
        ],
        nochebuena: [
          "Ho ho ho ! Cette nuit je pars en traîneau, {child}. Va vite te coucher, car si tu es réveillé, je ne peux pas passer.",
          "Je distribue déjà les cadeaux dans ton quartier, {child}. Qu'il fait froid là-haut !",
          "Rodolphe a mangé les carottes que tu as laissées, {child}. Elles étaient délicieuses ! Merci.",
        ],
        manana: [
          "Joyeux Noël, {child} ! Cette nuit je suis passé chez toi et j'ai laissé les cadeaux près du sapin. Avant de les ouvrir, dis-moi : tu as bien dormi ?",
          "Tu as vu comment Rodolphe a grignoté la carotte ? Regarde bien près du sapin, {child}…",
          "Tu peux ouvrir tes cadeaux maintenant, {child} ! Ouvre-les avec plein d'enthousiasme et remercie ta famille. Ho ho ho !",
          "Ça a été un plaisir, {child}. On se voit l'année prochaine. Joyeux Noël !",
        ],
      },
    },
  },
  befana: {
    it: {
      name: 'La Befana',
      shortName: 'la Befana',
      audience: 'la Befana',
      deName: 'della Befana',
      tagline: 'Con la scopa e un sacco di dolci',
      busyAck: 'Ciao, {child}! Ho ricevuto il tuo messaggio. Adesso sto volando con la scopa per portare i dolci, ma ti rispondo appena atterro sul tetto.',
      placeLabel: 'il camino',
      selfIntro: 'Sono la Befana',
      avatarTap: 'Buona, buona!',
      fromLabel: 'dal camino',
      lineNote: 'Con la Befana hai una linea magica: solo tu e lei potete leggerla',
      kidUi: {
        hello: 'Ciao, {child}!',
        messageFor: 'Messaggio per la Befana',
        writeTo: 'Scrivi alla Befana…',
        typing: 'La Befana sta scrivendo…',
        recording: 'La Befana sta registrando un messaggio…',
        closed: 'La Befana è volata a preparare i dolci. Ti scriverà di nuovo presto!',
      },
      intro: { connecting: 'Collegamento con il camino…', ready: 'La linea con il camino è aperta', button: 'Apri il messaggio della Befana' },
      typingQuips: ['si sistema il cappello a punta…', 'scrive con la scopa appoggiata alla sedia…', "mescola un po' di fuliggine nell'inchiostro…"],
      photoReplies: [
        'Che disegno bellissimo, {child}! Lo attacco vicino al camino, dove lo vedono tutti.',
        'Ehi, ehi! Mi hai fatta sorridere, {child}. Se me lo mostri ancora, ti lascio un dolcetto in più.',
        "Grazie per avermelo mostrato, {child}. Cosa ti piace di più di quello che hai fatto?",
      ],
      plans: {},
      moments: {
        primero: [
          'Ciao, {child}! Sono la Befana. Sono scesa dal camino con la fuliggine sul naso e la scopa in mano. Mi hai scritto!',
          'Ogni notte porto dolci ai bambini buoni, e tu sei sulla mia lista. Che cosa ti piace mangiare, {child}?',
        ],
        preguntas: [
          "Qual è stata la cosa più bella che hai fatto quest'anno, {child}? Me la racconti?",
          "Hai aiutato qualcuno in casa, {child}? Chi aiuta merita un dolcetto in più.",
          'Se potessi chiedere un desiderio che non sia un giocattolo, quale sarebbe, {child}?',
        ],
        charla: [
          'Ciao, {child}! Stanotte sul tetto c\'era una luna bellissima, e la mia gatta ha fatto le fusa per tutto il viaggio.',
          'Ti ho visto dalla finestra, {child}. Continua così, mi hai fatto un ottimo effetto.',
        ],
        noche: [
          'Stanotte porterò i dolci, {child}. Vai a dormire presto, che se sei sveglio non posso passare dal camino.',
          'Sto già preparando la scopa e il sacco, {child}. Che freddo sul tetto!',
        ],
        manana: [
          "Buona Befana, {child}! Ieri notte ho lasciato i dolci vicino al camino. Prima di aprirli, dimmi: hai dormito bene?",
          'Ora puoi aprire il tuo sacchetto, {child}! Aprilo con gioia e ringrazia la tua famiglia. Ciao, ciao!',
        ],
      },
    },
  },
  san_nicolas: {
    fr: {
      name: 'Saint Nicolas',
      shortName: 'Saint Nicolas',
      audience: 'Saint Nicolas',
      deName: 'de Saint Nicolas',
      tagline: 'Le bon saint des cadeaux',
      busyAck: "Bonjour, {child} ! J'ai reçu ton message. Je suis en train de préparer mes friandises pour la nuit, mais je te réponds dès que je peux.",
      placeLabel: "le ciel d'hiver",
      selfIntro: 'Je suis Saint Nicolas',
      avatarTap: 'Bonjour, mon enfant !',
      fromLabel: 'du ciel',
      lineNote: 'Avec Saint Nicolas, tu as une ligne magique : toi et lui seuls pouvez la lire',
      kidUi: {
        hello: 'Bonjour, {child} !',
        messageFor: 'Message pour Saint Nicolas',
        writeTo: 'Écris à Saint Nicolas…',
        typing: "Saint Nicolas est en train d'écrire…",
        recording: 'Saint Nicolas enregistre un message…',
        closed: "Saint Nicolas est parti préparer ses friandises. Il t'écrira bientôt !",
      },
      intro: { connecting: 'Connexion avec le ciel…', ready: 'La ligne avec Saint Nicolas est ouverte', button: 'Ouvrir le message de Saint Nicolas' },
      typingQuips: ['réajuste sa mitre…', 'écrit en tenant son bâton de berger…', 'range ses friandises en même temps…'],
      photoReplies: [
        "Quel beau dessin, {child} ! Je le garde dans ma hotte, avec tous les autres.",
        'Bonjour, mon enfant ! Ton dessin me fait très plaisir, {child}.',
        "Merci de me l'avoir montré, {child}. Qu'est-ce que tu préfères dans ce que tu as fait ?",
      ],
      plans: {},
      moments: {
        primero: [
          "Bonjour, {child} ! C'est moi, Saint Nicolas. Je viens de descendre du ciel avec ma hotte pleine de friandises. Tu m'as écrit !",
          "Dis-moi, est-ce que tu as été sage ce mois-ci, {child} ? Ton nom est sur ma liste.",
        ],
        preguntas: [
          "Quel a été le plus beau moment de ton année, {child} ? Dis-le-moi.",
          "Tu as aidé quelqu'un cette année, {child} ? Les enfants qui aident leurs camarades reçoivent toujours une friandise en plus.",
          "Si tu pouvais faire un vœu qui ne soit pas un jouet, lequel serait-ce, {child} ?",
        ],
        charla: [
          "Bonjour, {child} ! Là-haut il fait froid, mais mon âne est très content de voyager avec moi.",
          "J'ai reçu ta lettre, {child}. Je la lis avec beaucoup d'attention.",
        ],
        noche: [
          "Cette nuit je passe chez toi, {child}. Va vite te coucher, car si tu es réveillé, je ne peux pas entrer.",
          "Je prépare déjà tes friandises, {child}. Qu'il fait froid dans la neige !",
        ],
        manana: [
          "Bonjour, {child} ! Cette nuit je suis passé chez toi et j'ai laissé tes friandises près de ta chaussure. Avant de les ouvrir, dis-moi : tu as bien dormi ?",
          "Tu peux ouvrir tes friandises maintenant, {child} ! Ouvre-les avec joie et remercie ta famille. À l'année prochaine !",
        ],
      },
    },
  },
  duende_chispa: {
    it: {
      name: "{elf}, l'elfo dispettoso",
      shortName: '{elf}',
      audience: '{elf}',
      deName: "di {elf}",
      tagline: 'Un elfo molto dispettoso',
      busyAck: 'Psss, psss! Ho ricevuto il tuo messaggio, {child}. Adesso sono nascosto a combinare una marachella, ma ti rispondo appena esco dal mio nascondiglio.',
      placeLabel: 'il rifugio degli elfi',
      selfIntro: 'Sono {elf}, un elfo molto dispettoso',
      avatarTap: 'Ih, ih, ih!',
      fromLabel: 'dal nascondiglio',
      lineNote: 'Con {elf} hai una linea magica: solo tu e lui potete leggerla',
      kidUi: {
        hello: 'Ciao, {child}!',
        messageFor: 'Messaggio per {elf}',
        writeTo: 'Scrivi a {elf}…',
        typing: '{elf} sta scrivendo…',
        recording: '{elf} sta registrando un messaggio…',
        closed: '{elf} è andato a preparare una marachella. Ti scriverà di nuovo presto!',
      },
      intro: { connecting: 'Cerco {elf} per tutta la casa…', ready: '{elf} è uscito dal suo nascondiglio', button: 'Apri il messaggio di {elf}' },
      typingQuips: ['ride piano piano…', 'scrive con le dita appiccicose di zucchero…', 'si nasconde perché tu non lo veda scrivere…'],
      photoReplies: [
        'Ih, ih, ih! Mi hai beccato, {child}! Sei il miglior cercatore di elfi del mondo.',
        'Che foto bellissima! Mi hai quasi lasciato il tempo di nascondermi, {child}.',
        'Prometto che domani mi nasconderò meglio. Anche se magari mi trovi di nuovo, {child}!',
      ],
      plans: {},
      moments: {
        primero: [
          'Ih, ih, ih! {child}? Mi hai trovato! Sono {elf}, un elfo molto dispettoso, e sono venuto a passare il Natale a casa tua.',
          'Ogni notte farò una marachella diversa e ogni mattina mi nasconderò in un posto nuovo. Ti va di cercarmi, {child}?',
        ],
        travesuras: [
          'Ieri notte ho mangiato un sacco di biscotti al formaggio e adesso ho il singhiozzo, {child}! Hic! Guarda bene dove mi trovo oggi.',
          'Oggi ho combinato una marachella enorme, {child}. Indizio: ha a che fare con qualcosa che si può aprire e chiudere. Hic!',
          'Mentre dormivi ho giocato con le tue cose, {child}. Ma le ho lasciate quasi dove stavano!',
        ],
        pillado: [
          'Ih, ih, ih! Mi hai beccato, {child}! Sei più veloce di un elfo da corsa.',
          'Accidenti! Pensavo che oggi non mi avresti trovato. Domani mi nasconderò meglio, {child}.',
        ],
        charla: [
          'Psss, psss! Ciao, {child}. Sono nascosto, ma ti sento. Come hai dormito?',
          'Qui nel mio nascondiglio c\'è odore di torrone e biscotti, {child}. Non dirlo a nessuno.',
          'Oggi mi sono addormentato in un posto stranissimo e per poco non mi ha beccato la tua mamma. Per fortuna sono molto agile!',
        ],
      },
    },
    fr: {
      name: "{elf}, le lutin espiègle",
      shortName: '{elf}',
      audience: '{elf}',
      deName: 'de {elf}',
      tagline: 'Un lutin très espiègle',
      busyAck: "Chut, chut ! J'ai reçu ton message, {child}. Je suis caché en train de faire une bêtise, mais je te réponds dès que je sors de ma cachette.",
      placeLabel: 'le coin des lutins',
      selfIntro: 'Je suis {elf}, un lutin très espiègle',
      avatarTap: 'Hi hi hi !',
      fromLabel: 'de ma cachette',
      lineNote: 'Avec {elf}, tu as une ligne magique : toi et lui seuls pouvez la lire',
      kidUi: {
        hello: 'Bonjour, {child} !',
        messageFor: 'Message pour {elf}',
        writeTo: 'Écris à {elf}…',
        typing: "{elf} est en train d'écrire…",
        recording: '{elf} enregistre un message…',
        closed: "{elf} est parti préparer une espièglerie. Il t'écrira bientôt !",
      },
      intro: { connecting: 'Je cherche {elf} dans toute la maison…', ready: '{elf} est sorti de sa cachette', button: 'Ouvrir le message de {elf}' },
      typingQuips: ['rit tout bas…', 'écrit avec les doigts collants de sucre…', 'se cache pour que tu ne le voies pas écrire…'],
      photoReplies: [
        'Hi hi hi ! Tu m\'as trouvé, {child} ! Tu es le meilleur chercheur de lutins du monde.',
        "Quelle belle photo ! Tu m'as presque laissé le temps de me cacher, {child}.",
        'Promis, demain je me cacherai mieux. Même si tu me retrouves encore, {child} !',
      ],
      plans: {},
      moments: {
        primero: [
          'Hi hi hi ! {child} ? Tu m\'as trouvé ! Je suis {elf}, un lutin très espiègle, et je viens passer Noël chez toi.',
          'Chaque nuit je ferai une espièglerie différente et chaque matin je me cacherai dans un nouvel endroit. Tu veux jouer à cache-cache avec moi, {child} ?',
        ],
        travesuras: [
          "Hier soir j'ai mangé plein de biscuits au fromage et maintenant j'ai le hoquet, {child} ! Hic ! Regarde bien où je suis aujourd'hui.",
          "Aujourd'hui j'ai fait une énorme bêtise, {child}. Indice : ça a un rapport avec quelque chose qui s'ouvre et se ferme. Hic !",
          "Pendant que tu dormais, j'ai joué avec tes affaires, {child}. Mais je les ai laissées presque à leur place !",
        ],
        pillado: [
          'Hi hi hi ! Tu m\'as eu, {child} ! Tu es plus rapide qu\'un lutin de course.',
          'Oups ! Je pensais que tu ne me trouverais pas aujourd\'hui. Demain je me cacherai mieux, {child}.',
        ],
        charla: [
          "Chut, chut ! Bonjour, {child}. Je suis caché mais je t'entends. Tu as bien dormi ?",
          'Ici dans ma cachette ça sent le nougat et les biscuits, {child}. Ne le dis à personne.',
          "Aujourd'hui je me suis endormi dans un endroit bizarre et ta maman a failli me trouver. Heureusement, je suis très agile !",
        ],
      },
    },
  },
};

/** Etiquetas y consejos de los momentos (y nombres de los planes) que ven los padres en su panel, en italiano y francés. Clave: id del personaje → idioma. */
export interface ItFrMeta {
  moments: Record<string, { label: string; tip?: string }>;
  plans?: Record<string, string>;
}

export const ITFR_META: Partial<Record<string, Partial<Record<'it' | 'fr', ItFrMeta>>>> = {
  papa_noel: {
    it: {
      moments: {
        primero: { label: 'Primo saluto', tip: 'Il primo è quello che conta di più: lo mandi appena il bambino apre il link.' },
        taller: { label: 'Dall’officina' },
        preguntas: { label: 'Domande', tip: 'Chieda con curiosità, senza interrogare. Ciò che racconta serve ad aiutarlo, mai a rimproverarlo: se si sente giudicato, smetterà di raccontare.' },
        charla: { label: 'Chiacchierata' },
        nochebuena: { label: 'Vigilia di Natale' },
        manana: { label: 'Mattina di Natale', tip: 'Usi la schermata a sorpresa per il messaggio dell’apertura dei regali.' },
      },
      plans: { nochebuena: 'Vigilia di Natale', navidad: 'Giorno di Natale' },
    },
    fr: {
      moments: {
        primero: { label: 'Premier salut', tip: 'Le premier est celui qui compte le plus : envoyez-le dès que l’enfant ouvre le lien.' },
        taller: { label: 'Nouvelles de l’atelier' },
        preguntas: { label: 'Questions', tip: 'Posez vos questions avec curiosité, sans interroger. Ce qu’il raconte sert à l’aider, jamais à le gronder : s’il se sent jugé, il cessera de se confier.' },
        charla: { label: 'Discussion' },
        nochebuena: { label: 'Réveillon de Noël' },
        manana: { label: 'Matin de Noël', tip: 'Utilisez l’écran surprise pour le message de l’ouverture des cadeaux.' },
      },
      plans: { nochebuena: 'Réveillon de Noël', navidad: 'Jour de Noël' },
    },
  },
  duende_chispa: {
    it: {
      moments: {
        primero: { label: 'Primo saluto', tip: 'Lo mandi la mattina in cui il bambino lo «trova» per la prima volta, o appena apre il link.' },
        travesuras: { label: 'Marachelle', tip: 'Lo racconti con parole Sue e, se può, mandi una foto della scena. Qui trova solo qualche spunto.' },
        pillado: { label: 'Colto sul fatto' },
        charla: { label: 'Chiacchierata' },
      },
    },
    fr: {
      moments: {
        primero: { label: 'Premier salut', tip: 'Envoyez-le le matin où l’enfant le « trouve » pour la première fois, ou dès qu’il ouvre le lien.' },
        travesuras: { label: 'Bêtises', tip: 'Racontez-le avec vos mots et, si possible, envoyez une photo de la scène. Ici, vous ne trouvez que des idées.' },
        pillado: { label: 'Pris sur le fait' },
        charla: { label: 'Discussion' },
      },
    },
  },
  befana: {
    it: {
      moments: {
        primero: { label: 'Primo saluto', tip: 'Il primo è quello che conta di più: lo mandi appena il bambino apre il link.' },
        preguntas: { label: 'Domande', tip: 'Chieda con curiosità, senza interrogare: se il bambino si sente giudicato, smetterà di raccontare.' },
        charla: { label: 'Chiacchierata' },
        noche: { label: 'Vigilia dell’Epifania' },
        manana: { label: 'Mattina della Befana', tip: 'Usi la schermata a sorpresa per il messaggio dell’apertura delle calze.' },
      },
    },
  },
  san_nicolas: {
    fr: {
      moments: {
        primero: { label: 'Premier salut', tip: 'Le premier est celui qui compte le plus : envoyez-le dès que l’enfant ouvre le lien.' },
        preguntas: { label: 'Questions', tip: 'Posez vos questions avec curiosité, sans interroger : s’il se sent jugé, il cessera de se confier.' },
        charla: { label: 'Discussion' },
        noche: { label: 'Nuit de Saint Nicolas' },
        manana: { label: 'Matin des cadeaux', tip: 'Utilisez l’écran surprise pour le message de l’ouverture des cadeaux.' },
      },
    },
  },
};
