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

export const ITFR_TONGUES: Partial<Record<CharacterId, Partial<Record<'it' | 'fr', ItFrTongue>>>> = {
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
        'Rodolfo dice che gli piace moltissimo. Me la metto in tasca al cappotto per mostrarla alla signora Natale.',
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
          'Mi si è impigliata la barba in una ghirlanda, {child}. Gli elfi sono un bel po\' che cercano di sbrogliarmela. Oh oh oh!',
          'Gli elfi mi hanno riempito gli stivali di glitter. Lascio lucine per tutto il Polo Nord, {child}.',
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
      busyAck: "Ho ho ho ! J'ai reçu ton message, {child}. Je suis à l'atelier avec beaucoup de travail en ce moment, mais je te réponds dès que je peux.",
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
      typingQuips: ['se nettoie les lunettes…', 'écrit doucement avec les gants encore aux mains…', 'écrit pendant que Rodolfo regarde par-dessus son épaule…'],
      photoReplies: [
        "Quel beau dessin, {child} ! Je vais l'accrocher au mur de mon atelier, avec ceux des autres enfants.",
        "Ho ho ho ! Les lutins sont restés bouche bée devant ta photo, {child}. Tu as très bien réussi !",
        'Rodolfo dit qu\'il adore. Je la garde dans la poche de mon manteau pour la montrer à Madame Noël.',
        "Merci de me l'avoir montrée, {child}. Tu me racontes ce que tu préfères dans ce que tu as fait ?",
      ],
      plans: {
        nochebuena: [
          "Ho ho ho ! Je charge déjà le traîneau, {child}. Les lutins m'ont aidé à ranger tous les cadeaux et Rodolfo est très nerveux.",
          "Rodolfo et moi, nous décollons du Pôle Nord, {child}. Qu'il fait froid ici-haut ! Prépare les carottes et va vite te coucher.",
          "Je survole déjà ta ville, {child}. On voit les petites lumières de toutes les maisons. Dors vite, car si tu es réveillé, je ne peux pas passer. Ho ho ho !",
        ],
        navidad: [
          "Joyeux Noël, {child} ! Cette nuit je suis passé chez toi et j'ai laissé les cadeaux près du sapin. Avant de les ouvrir, dis-moi : tu as bien dormi ?",
          "Qu'est-ce qui t'a le plus plu, {child} ? Dis-le-moi, les lutins et moi avons très hâte de le savoir ! Ho ho ho !",
        ],
      },
      moments: {
        primero: [
          "Ho ho ho ! {child} ? C'est bien toi ? Un lutin m'a dit que tu allais m'écrire, et j'ai failli renverser mon chocolat chaud !",
          "Je suis assis dans mon fauteuil de l'atelier, avec mes bottes bien chaudes et les lutins qui emballent autour de moi. Comment vas-tu, {child} ?",
          "J'ai ton prénom inscrit dans mon grand livre, {child}. Et je te dis un secret : il est sur la page de ceux qui sont sages.",
        ],
        taller: [
          "Ho ho ho ! Un lutin a goûté un bonbon de l'atelier et sa langue est devenue verte. Il n'arrête pas de rire, {child}.",
          "Ma barbe s'est emmêlée dans une guirlande, {child}. Les lutins essaient de la démêler depuis un bon moment. Ho ho ho !",
          "Les lutins m'ont rempli les bottes de paillettes. Je laisse des petites étincelles partout au Pôle Nord, {child}.",
          "Rodolfo est jaloux parce qu'aujourd'hui j'écris à toi. Je lui ai donné une carotte en plus pour que ça lui passe, {child}.",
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
          "Rodolfo t'envoie un salut avec son nez rouge. Tu lui laisseras quelques carottes la nuit de Noël ?",
        ],
        nochebuena: [
          "Ho ho ho ! Cette nuit je pars en traîneau, {child}. Va vite te coucher, car si tu es réveillé, je ne peux pas passer.",
          "Je distribue déjà les cadeaux dans ton quartier, {child}. Qu'il fait froid ici-haut !",
          "Rodolfo a mangé les carottes que tu as laissées, {child}. Elles étaient délicieuses ! Merci.",
        ],
        manana: [
          "Joyeux Noël, {child} ! Cette nuit je suis passé chez toi et j'ai laissé les cadeaux près du sapin. Avant de les ouvrir, dis-moi : tu as bien dormi ?",
          "Tu as vu comment Rodolfo a grignoté la carotte ? Regarde bien près du sapin, {child}…",
          "Tu peux ouvrir tes cadeaux maintenant, {child} ! Ouvre-les avec plein d'enthousiasme et remercie ta famille. Ho ho ho !",
          "Ça a été un plaisir, {child}. On se voit l'année prochaine. Joyeux Noël !",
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
          'Chaque nuit je ferai une espièglerie différente et chaque matin je me cacherai dans un nouvel endroit. Tu veux me chercher avec moi, {child} ?',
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
