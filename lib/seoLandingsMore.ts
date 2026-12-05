import type { Landing } from '@/lib/seoLandings';

export type MoreLandingId = 'en-santa' | 'en-elf' | 'en-tooth-fairy' | 'it-babbo-natale' | 'it-elfo' | 'fr-pere-noel' | 'fr-lutin';

/**
 * Landings propias de los personajes que faltaban en su idioma: Santa, el elfo y el Hada de los dientes (inglés),
 * Babbo Natale y el elfo (italiano), Père Noël y el lutin (francés). Escritas a mano, a los padres de «usted» en italiano
 * y francés. Cuenta atrás: todos menos el Hada de los dientes (su fecha depende de cuándo se cae el diente).
 */
const EN_FREE = '__FREE__';
const EN_SAFE = 'We only ask for your child’s first name: never a surname, address or phone number. There are no accounts or passwords: the portal opens with a private link that only the people you choose have. The conversation is deleted automatically after 45 days, or earlier if you delete the portal.';
const EN_NOAPP = 'No. It all works from the browser on your phone, tablet or computer, with a link. If you like, you can add it to your home screen to open it like an app.';
const EN_PANEL = 'From yours. You have a private panel with the live conversation, and you reply as the character, with text, photos or videos, right now or scheduled for later. Your child uses their own link on their phone or tablet.';
const IT_NOAPP = 'No. Funziona dal browser del telefono, del tablet o del computer, con un link. Se vuole, può aggiungerlo alla schermata iniziale per aprirlo come un’app.';
const IT_SAFE = 'Chiediamo solo il nome di battesimo del bambino: mai cognome, indirizzo o telefono. Non ci sono account né password: il portale si apre con un link privato che ha solo chi decide Lei. La conversazione si cancella da sola dopo 45 giorni, o prima se elimina il portale.';
const IT_PANEL = 'Dal Suo. Ha un pannello privato con la conversazione in diretta e risponde come il personaggio, con testo, foto o video, subito o programmato. Il bambino usa il suo link sul suo telefono o tablet.';
const FR_NOAPP = 'Non. Tout fonctionne depuis le navigateur du téléphone, de la tablette ou de l’ordinateur, avec un lien. Si vous le souhaitez, vous pouvez l’ajouter à l’écran d’accueil pour l’ouvrir comme une appli.';
const FR_SAFE = 'Nous ne demandons que le prénom de l’enfant : jamais de nom de famille, d’adresse ni de téléphone. Il n’y a ni compte ni mot de passe : le portail s’ouvre avec un lien privé que seules les personnes que vous choisissez possèdent. La discussion s’efface automatiquement après 45 jours, ou plus tôt si vous supprimez le portail.';
const FR_PANEL = 'Depuis le vôtre. Vous disposez d’un espace privé avec la discussion en direct, et vous répondez en tant que personnage, avec du texte, des photos ou des vidéos, tout de suite ou programmés. L’enfant utilise son propre lien sur son téléphone ou sa tablette.';

export const MORE_LANDINGS: Record<MoreLandingId, Landing> = {
  'en-santa': {
    id: 'en-santa',
    story: { title: 'The story of Santa Claus', paragraphs: [
      'It all began with a 4th-century bishop: Saint Nicholas of Myra, in what is now Turkey. Legend says he helped poor families in secret, leaving coins at night so that nobody knew who had left them.',
      'Centuries later, the Dutch called him Sinterklaas and took him to New York, where he became Santa Claus. A famous poem from 1823 gave him a sleigh and eight flying reindeer, and 19th-century drawings gave him his white beard, red suit and home at the North Pole. Today he is a cheerful grandfather whom every family imagines a little differently, and who always has time to read the children’s letters.'
    ] },
    lang: 'en',
    path: '/en/santa-claus',
    ctaHref: '/en/start',
    related: [],
    characterId: 'papa_noel',
    short: 'Santa Claus',
    title: 'Chat with Santa Claus online for kids',
    description: 'A private chat where Santa Claus writes to your child by name: the North Pole, the reindeer and Christmas Eve. Opens with a link, nothing to download. Free for now.',
    h1: 'Chat with Santa Claus: a magic message for your child',
    lead: 'Your child opens a private link on their phone or tablet and finds Santa waiting: he says hello by name, tells them about the workshop and Rudolph, and replies right away. You decide what he says and when. Nothing to download.',
    who: 'Santa Claus',
    steps: [
      ['Create the portal', 'Just your child’s first name and choosing Santa. One minute.'],
      ['Give them their private link', 'It is a link just for them: open it on their phone or tablet and Santa greets them by name.'],
      ['Reply as Santa', 'From your panel you see the conversation and reply with text, photos or videos. If you run out of ideas, there are message suggestions for every moment.'],
    ],
    chat: [
      { from: 'personaje', text: 'Ho, ho, ho! Hello, Lucy! Is it really you? An elf told me you were going to write, and I almost spilled my hot chocolate!' },
      { from: 'ninio', text: 'Yes! Is Rudolph with you?' },
      { from: 'personaje', text: 'He is, Lucy! He is very happy and sends you a red-nosed hello. Have you been good this year?' },
    ],
    ideas: [
      { situation: 'First hello', text: 'Ho, ho, ho! Hello, [Name]! I’m just finishing the presents in the workshop. How are you?' },
      { situation: 'Being good', text: 'My elves tell me you have been very good this year, [Name]. Keep it up, the big book is watching!' },
      { situation: 'Christmas Eve', text: 'I’m setting off tonight, [Name]. Go to bed early, because I can’t come in if you are awake.' },
      { situation: 'Christmas morning', text: 'Merry Christmas, [Name]! Last night I stopped by your house. Did you sleep well?' },
    ],
    countdown: { title: 'Santa arrives in…', dateText: 'Christmas Eve · 24 December', month: 12, day: 24 },
    extra: {
      title: 'When and how Santa writes',
      text: 'Santa visits on the night of 24 December. With this portal your child can chat with him before then, in English and in a private conversation. You choose the timing: messages can be sent right away or scheduled for Christmas Eve and Christmas morning.',
    },
    faq: [
      { q: 'How do I chat with Santa Claus online?', a: 'Create your child’s portal, choose Santa and give them their private link. Santa greets them by name and replies in the chat, in real time.' },
      { q: 'Is the chat with Santa free?', a: EN_FREE },
      { q: 'Do I need to download an app?', a: EN_NOAPP },
      { q: 'Is it safe for my child?', a: EN_SAFE },
      { q: 'Which phone do I reply from?', a: EN_PANEL },
    ],
  },
  'en-elf': {
    id: 'en-elf',
    story: { title: 'The story of the elves and the mischievous elf', paragraphs: [
      'In Nordic folklore, elves and small household spirits were often playful and a little mischievous: they moved things, hid objects and played tricks on those who forgot to be kind. Over time, the idea of Christmas elves as Santa’s helpers grew, especially in the 19th and 20th centuries.',
      'In 2005 a children’s book about an elf who watches over the house from the shelf made the idea popular around the world. Here the elf is a little different: he writes to your child in person, hides somewhere new every morning and leaves a message in each of his hiding places.'
    ] },
    lang: 'en',
    path: '/en/elf',
    ctaHref: '/en/start',
    related: [],
    characterId: 'duende_chispa',
    short: 'the mischievous elf',
    title: 'Chat with the mischievous Christmas elf online',
    description: 'A private chat with a mischievous Christmas elf who writes to your child by name, hides in a new spot each morning and gets up to mischief. Opens with a link. Free for now.',
    h1: 'Chat with the mischievous elf: a new hiding spot every morning',
    lead: 'Your child opens a private link and finds the elf, who says hello by name and tells them about last night’s mischief. Every night a new prank, every morning a new hiding spot. You choose the name of the elf and the timing. Nothing to download.',
    who: 'the mischievous elf',
    steps: [
      ['Create the portal', 'Just your child’s first name and choosing the elf. You can also give him a name. One minute.'],
      ['Give them their private link', 'It is a link just for them: open it on their phone or tablet and the elf greets them by name.'],
      ['Reply as the elf', 'From your panel you see the conversation and reply with text, photos or videos. If you run out of ideas, there are a lot of prank ideas for every night.'],
    ],
    chat: [
      { from: 'personaje', text: 'Hee, hee, hee! Hello, Lucy! You found me! I’m a very mischievous elf, and I’ve come to spend Christmas at your house.' },
      { from: 'ninio', text: 'Where are you hiding today?' },
      { from: 'personaje', text: 'Hint: it has something to do with something you can open and close. Hic! Look carefully, Lucy.' },
    ],
    ideas: [
      { situation: 'First hello', text: 'Hee, hee, hee! Hello, [Name]! I’ve come from the North Pole to spend Christmas with you. Will you come looking for me?' },
      { situation: 'Mischief', text: 'Last night I ate a whole pile of cheese crackers and now I have the hiccups, [Name]! Hic! Look carefully for where I am today.' },
      { situation: 'Caught', text: 'Oh no, you found me, [Name]! You are faster than a racing elf. Tomorrow I will hide better.' },
      { situation: 'Good morning', text: 'Good morning, [Name]! Last night I wrapped myself up in the paper. Can you help me out?' },
    ],
    countdown: { title: 'The elf says goodbye in…', dateText: 'Christmas Eve · 24 December', month: 12, day: 24 },
    extra: {
      title: 'Every night a prank, every morning a hiding spot',
      text: 'The elf stays until Christmas Eve and writes to your child every morning, with a new idea for where he is hiding. You can tell the mischief in your own words and send a photo of the scene, and the elf will reply as if it really happened.',
    },
    faq: [
      { q: 'How do I chat with the Christmas elf online?', a: 'Create your child’s portal, choose the elf and give them their private link. The elf greets them by name and replies in the chat, in real time.' },
      { q: 'Is the chat with the elf free?', a: EN_FREE },
      { q: 'Do I need to download an app?', a: EN_NOAPP },
      { q: 'Is it safe for my child?', a: EN_SAFE },
      { q: 'Which phone do I reply from?', a: EN_PANEL },
    ],
  },
  'en-tooth-fairy': {
    id: 'en-tooth-fairy',
    story: { title: 'The story of the Tooth Fairy', paragraphs: [
      'In many countries a child who loses a tooth leaves it under the pillow and wakes up to a little surprise. In France it is the Petite Souris (the little mouse), in Spain the Ratoncito Pérez, and in English-speaking countries the Tooth Fairy: a small fairy who collects teeth at night and leaves a coin in exchange.',
      'The tradition is very old and changes from place to place, but the idea is always the same: the first lost tooth is a big moment, and someone magical notices it. The Tooth Fairy writes to your child on the night a tooth comes out, and leaves a message and a surprise under the pillow.'
    ] },
    lang: 'en',
    path: '/en/tooth-fairy',
    ctaHref: '/en/start',
    related: [],
    characterId: 'tooth_fairy',
    short: 'the Tooth Fairy',
    title: 'Chat with the Tooth Fairy online for kids',
    description: 'A private chat with the Tooth Fairy. When a tooth comes out, she writes to your child by name, celebrates the tooth and leaves a surprise under the pillow. Opens with a link. Free for now.',
    h1: 'Chat with the Tooth Fairy: a message for the night a tooth comes out',
    lead: 'When your child loses a tooth, the Tooth Fairy writes to them in a private chat: she celebrates the tooth, asks how it happened and promises a visit that night. Your child opens a link on their phone or tablet. Nothing to download.',
    who: 'the Tooth Fairy',
    steps: [
      ['Create the portal', 'Just your child’s first name and choosing the Tooth Fairy. One minute.'],
      ['Give them their private link', 'It is a link just for them: open it on their phone or tablet and the Tooth Fairy greets them by name.'],
      ['Reply as the Tooth Fairy', 'From your panel you see the conversation and reply with text, photos or videos, right when the tooth comes out or the next morning.'],
    ],
    chat: [
      { from: 'personaje', text: 'Tinkle, tinkle! Hello, Lucy! A little star told me you lost a tooth. Congratulations!' },
      { from: 'ninio', text: 'Yes! Will you come tonight?' },
      { from: 'personaje', text: 'I will, Lucy. Put your tooth under your pillow and go to sleep nice and early. I’ll bring my little bag of coins!' },
    ],
    ideas: [
      { situation: 'First hello', text: 'Tinkle, tinkle! Hello, [Name]! A little star told me you lost a tooth. Congratulations! How did it happen?' },
      { situation: 'The tooth', text: 'Put your tooth in a little box and slide it under your pillow, [Name]. I’ll come and find it tonight.' },
      { situation: 'That night', text: 'I’m on my way, [Name]. I’m flying over the rooftops with my little bag of coins. How exciting!' },
      { situation: 'The next morning', text: 'Good morning, [Name]! I stopped by your house last night. Look under your pillow, because I left you something.' },
    ],
    extra: {
      title: 'The night a tooth comes out',
      text: 'The Tooth Fairy writes to your child the day a tooth comes out, visits that night and says goodbye the next morning, with a surprise under the pillow. You decide when each message is sent, so the magic arrives at the right moment.',
    },
    faq: [
      { q: 'How do I chat with the Tooth Fairy online?', a: 'Create your child’s portal, choose the Tooth Fairy and give them their private link. She greets them by name and replies in the chat, in real time.' },
      { q: 'Is the chat with the Tooth Fairy free?', a: EN_FREE },
      { q: 'Do I need to download an app?', a: EN_NOAPP },
      { q: 'Is it safe for my child?', a: EN_SAFE },
      { q: 'Which phone do I reply from?', a: EN_PANEL },
    ],
  },
  'it-babbo-natale': {
    id: 'it-babbo-natale',
    story: { title: 'La storia di Babbo Natale', paragraphs: [
      'Tutto comincia con san Nicola di Mira, un vescovo del IV secolo, nell’attuale Turchia. Si racconta che aiutasse in segreto le famiglie più povere, lasciando monete di notte perché nessuno sapesse chi le aveva portate.',
      'Nei secoli il suo nome è cambiato: in Olanda è diventato Sinterklaas e negli Stati Uniti Santa Claus. Un poema famoso del 1823 gli ha dato la slitta e le otto renne volanti, e i disegni dell’Ottocento la barba bianca, il vestito rosso e la casa al Polo Nord. Oggi Babbo Natale è un nonno allegro, che ogni famiglia immagina a modo suo e che ha sempre tempo per leggere le lettere dei bambini.'
    ] },
    lang: 'it',
    path: '/it/babbo-natale',
    ctaHref: '/it/start',
    related: [],
    characterId: 'papa_noel',
    short: 'Babbo Natale',
    title: 'Chat con Babbo Natale online per bambini',
    description: 'Una chat privata in cui Babbo Natale scrive al suo piccolo per nome: il Polo Nord, le renne e la notte di Natale. Si apre con un link, senza scaricare nulla. Gratis per ora.',
    h1: 'Parla con Babbo Natale in chat: un messaggio magico per suo figlio',
    lead: 'Suo figlio o sua figlia apre un link privato sul suo telefono o tablet e trova Babbo Natale ad aspettarlo: lo saluta per nome, gli racconta dell’officina e di Rodolfo e gli risponde al momento. È Lei a decidere cosa dice e quando. Senza scaricare nulla.',
    who: 'Babbo Natale',
    steps: [
      ['Apra il portale', 'Basta il nome di battesimo di suo figlio e la scelta di Babbo Natale. Un minuto.'],
      ['Gli dia il suo link privato', 'È un link solo suo: lo apra sul telefono o sul tablet del bambino e Babbo Natale lo saluta per nome.'],
      ['Risponda come Babbo Natale', 'Dal pannello vede la conversazione e risponde con testo, foto o video. Se non sa cosa dire, ci sono idee di messaggi per ogni momento.'],
    ],
    chat: [
      { from: 'personaje', text: 'Ho, ho, ho! Ciao, Luca! Sei davvero tu? Un elfo mi ha detto che mi avresti scritto!' },
      { from: 'ninio', text: 'Sì! Ci sarà Rodolfo con te?' },
      { from: 'personaje', text: 'Certo, Luca! Ti manda un saluto con il suo nasino rosso. Sei stato bravo quest’anno?' },
    ],
    ideas: [
      { situation: 'Primo saluto', text: 'Ho, ho, ho! Ciao, [Nome]! Sto finendo i regali nell’officina. Come stai?' },
      { situation: 'Per fare il bravo', text: 'I miei elfi mi dicono che sei stato molto bravo quest’anno, [Nome]. Continua così: il grande libro ti tiene d’occhio!' },
      { situation: 'Vigilia di Natale', text: 'Stanotte parto, [Nome]. Vai a letto presto, perché non posso entrare se sei sveglio.' },
      { situation: 'La mattina di Natale', text: 'Buon Natale, [Nome]! Ieri sera sono passato da casa tua. Hai dormito bene?' },
    ],
    countdown: { title: 'Babbo Natale arriva tra…', dateText: 'Vigilia di Natale · 24 dicembre', month: 12, day: 24 },
    extra: {
      title: 'Quando e come scrive Babbo Natale',
      text: 'Babbo Natale passa la notte del 24 dicembre. Con questo portale suo figlio può chiacchierare con lui prima di quella notte, in italiano e in una conversazione privata. Lei sceglie i tempi: i messaggi si mandano subito oppure si programmano per la Vigilia e la mattina di Natale.',
    },
    faq: [
      { q: 'Come si fa a parlare con Babbo Natale in chat?', a: 'Crei il portale di suo figlio, scelga Babbo Natale e gli dia il suo link privato. Babbo Natale lo saluta per nome e gli risponde in chat, in tempo reale.' },
      { q: 'È gratis la chat con Babbo Natale?', a: '__FREE__' },
      { q: 'Devo scaricare un’app?', a: IT_NOAPP },
      { q: 'È sicuro per mio figlio?', a: IT_SAFE },
      { q: 'Da quale telefono rispondo?', a: IT_PANEL },
    ],
  },
  'it-elfo': {
    id: 'it-elfo',
    story: { title: 'La storia degli elfi e dell’elfo birbante', paragraphs: [
      'Nel folclore del nord Europa, gli elfi e gli spiritelli di casa erano spesso giocherelloni e un po’ birbanti: spostavano le cose, nascondevano gli oggetti e facevano scherzi a chi dimenticava di essere gentile. Con il tempo l’idea degli elfi di Natale, aiutanti di Babbo Natale, si è diffusa soprattutto tra Ottocento e Novecento.',
      'Nel 2005 un libro per bambini su un elfo che sorveglia la casa dagli scaffali ha reso l’idea famosa in tutto il mondo. Il nostro elfo è un po’ diverso: scrive al bambino in persona, ogni mattina si nasconde in un posto nuovo e lascia un messaggio in ogni nascondiglio.'
    ] },
    lang: 'it',
    path: '/it/elfo',
    ctaHref: '/it/start',
    related: [],
    characterId: 'duende_chispa',
    short: 'l’elfo birichino',
    title: 'Chat con l’elfo birichino online per bambini',
    description: 'Una chat privata con un elfo di Natale birichino che scrive al suo piccolo per nome, cambia nascondiglio ogni mattina e combina sempre qualche marachella. Si apre con un link. Gratis per ora.',
    h1: 'Parla con l’elfo birichino: ogni mattina un nascondiglio nuovo',
    lead: 'Suo figlio apre un link privato e trova l’elfo, che lo saluta per nome e gli racconta la marachella della notte. Ogni notte una birbonata, ogni mattina un nascondiglio diverso. Lei sceglie il nome dell’elfo e i tempi. Senza scaricare nulla.',
    who: 'l’elfo birichino',
    steps: [
      ['Apra il portale', 'Basta il nome di battesimo di suo figlio e la scelta dell’elfo. Può anche dargli un nome. Un minuto.'],
      ['Gli dia il suo link privato', 'È un link solo suo: lo apra sul telefono o sul tablet e l’elfo lo saluta per nome.'],
      ['Risponda come l’elfo', 'Dal pannello vede la conversazione e risponde con testo, foto o video. Se non ha idee, ci sono tante marachelle da proporre per ogni notte.'],
    ],
    chat: [
      { from: 'personaje', text: 'Ihi, ihi, ihi! Ciao, Luca! Mi hai trovato! Sono un elfo molto birichino e sono venuto a passare il Natale da te.' },
      { from: 'ninio', text: 'Dove ti sei nascosto oggi?' },
      { from: 'personaje', text: 'Indizio: ha a che fare con qualcosa che si può aprire e chiudere. Hic! Guarda bene, Luca.' },
    ],
    ideas: [
      { situation: 'Primo saluto', text: 'Ihi, ihi, ihi! Ciao, [Nome]! Sono arrivato dal Polo Nord per passare il Natale con te. Vieni a cercarmi?' },
      { situation: 'Birbonata', text: 'Stanotte ho mangiato un intero pacchetto di crackers al formaggio e ora ho il singhiozzo, [Nome]! Hic! Guarda bene dove mi nascondo oggi.' },
      { situation: 'Scoperto', text: 'Oh no, mi hai trovato, [Nome]! Sei più veloce di un elfo da corsa. Domani mi nasconderò meglio.' },
      { situation: 'Buongiorno', text: 'Buongiorno, [Nome]! Stanotte mi sono avvolto nella carta da regalo. Mi aiuti a uscire?' },
    ],
    countdown: { title: 'L’elfo birichino parte tra…', dateText: 'Vigilia di Natale · 24 dicembre', month: 12, day: 24 },
    extra: {
      title: 'Ogni notte una birbonata, ogni mattina un nascondiglio',
      text: 'L’elfo resta fino alla Vigilia e scrive a suo figlio ogni mattina, con un’idea nuova su dove si è nascosto. Può raccontare la marachella con parole sue e mandare una foto della scena: l’elfo risponde come se fosse davvero successa.',
    },
    faq: [
      { q: 'Come si fa a parlare con l’elfo di Natale in chat?', a: 'Crei il portale di suo figlio, scelga l’elfo e gli dia il suo link privato. L’elfo lo saluta per nome e gli risponde in chat, in tempo reale.' },
      { q: 'È gratis la chat con l’elfo?', a: '__FREE__' },
      { q: 'Devo scaricare un’app?', a: IT_NOAPP },
      { q: 'È sicuro per mio figlio?', a: IT_SAFE },
      { q: 'Da quale telefono rispondo?', a: IT_PANEL },
    ],
  },
  'fr-pere-noel': {
    id: 'fr-pere-noel',
    story: { title: 'L’histoire du Père Noël', paragraphs: [
      'Tout commence avec saint Nicolas, un évêque du IVe siècle, dans l’actuelle Turquie. On raconte qu’il aidait en secret les familles pauvres, en laissant des pièces la nuit pour que personne ne sache qui les avait données.',
      'Au fil des siècles, il est devenu Sinterklaas aux Pays-Bas puis Santa Claus aux États-Unis. Un poème célèbre de 1823 lui a donné son traîneau et ses huit rennes volants, et les images du XIXe siècle lui ont offert sa barbe blanche, son costume rouge et sa maison au pôle Nord. Aujourd’hui, c’est un grand-père joyeux que chaque famille imagine à sa façon, et qui a toujours le temps de lire les lettres des enfants.'
    ] },
    lang: 'fr',
    path: '/fr/pere-noel',
    ctaHref: '/fr/start',
    related: [],
    characterId: 'papa_noel',
    short: 'le Père Noël',
    title: 'Discuter avec le Père Noël en ligne pour enfants',
    description: 'Une discussion privée où le Père Noël écrit à votre enfant en l’appelant par son prénom : le pôle Nord, les rennes et la nuit de Noël. Un simple lien, rien à télécharger. Gratuit pour le moment.',
    h1: 'Discutez avec le Père Noël : un message magique pour votre enfant',
    lead: 'Votre enfant ouvre un lien privé sur son téléphone ou sa tablette et trouve le Père Noël qui l’attend : il le salue par son prénom, lui parle de l’atelier et de Rodolphe, et répond sur-le-champ. C’est vous qui décidez de ce qu’il dit et quand. Rien à télécharger.',
    who: 'le Père Noël',
    steps: [
      ['Ouvrez le portail', 'Il suffit du prénom de votre enfant et de choisir le Père Noël. Une minute.'],
      ['Donnez-lui son lien privé', 'C’est un lien rien qu’à lui : ouvrez-le sur le téléphone ou la tablette de l’enfant et le Père Noël le salue par son prénom.'],
      ['Répondez en tant que Père Noël', 'Depuis votre espace, vous voyez la discussion et répondez avec du texte, des photos ou des vidéos. Si vous manquez d’idées, des suggestions de messages vous attendent.'],
    ],
    chat: [
      { from: 'personaje', text: 'Ho, ho, ho ! Bonjour, Léa ! C’est bien toi ? Un lutin m’a dit que tu allais m’écrire, et j’ai failli renverser mon chocolat chaud !' },
      { from: 'ninio', text: 'Oui ! Rodolphe est avec toi ?' },
      { from: 'personaje', text: 'Bien sûr, Léa ! Il t’envoie un bonjour avec son petit nez rouge. Tu as été sage cette année ?' },
    ],
    ideas: [
      { situation: 'Premier salut', text: 'Ho, ho, ho ! Bonjour, [Prénom] ! Je termine les cadeaux dans l’atelier. Comment vas-tu ?' },
      { situation: 'Être sage', text: 'Mes lutins me disent que tu as été très sage cette année, [Prénom]. Continue comme ça : le grand livre te surveille !' },
      { situation: 'Réveillon de Noël', text: 'Je pars cette nuit, [Prénom]. Va te coucher tôt, car je ne peux pas entrer si tu es réveillé.' },
      { situation: 'Le matin de Noël', text: 'Joyeux Noël, [Prénom] ! Hier soir, je suis passé chez toi. As-tu bien dormi ?' },
    ],
    countdown: { title: 'Le Père Noël arrive dans…', dateText: 'Réveillon de Noël · 24 décembre', month: 12, day: 24 },
    extra: {
      title: 'Quand et comment écrit le Père Noël',
      text: 'Le Père Noël passe la nuit du 24 décembre. Avec ce portail, votre enfant peut discuter avec lui avant cette nuit-là, en français et dans une discussion privée. Vous choisissez le moment : les messages s’envoient tout de suite ou se programment pour le réveillon et le matin de Noël.',
    },
    faq: [
      { q: 'Comment discuter avec le Père Noël en ligne ?', a: 'Créez le portail de votre enfant, choisissez le Père Noël et donnez-lui son lien privé. Le Père Noël le salue par son prénom et lui répond dans la discussion, en temps réel.' },
      { q: 'La discussion avec le Père Noël est-elle gratuite ?', a: '__FREE__' },
      { q: 'Faut-il télécharger une appli ?', a: FR_NOAPP },
      { q: 'Est-ce sûr pour mon enfant ?', a: FR_SAFE },
      { q: 'Depuis quel téléphone dois-je répondre ?', a: FR_PANEL },
    ],
  },
  'fr-lutin': {
    id: 'fr-lutin',
    story: { title: 'L’histoire des lutins et du lutin malicieux', paragraphs: [
      'Dans le folklore français, le lutin est un petit esprit de la maison, souvent espiègle : il déplace les objets, cache les clés et joue des tours à ceux qui oublient d’être gentils. Au fil du temps, les lutins sont devenus les petits aides du Père Noël à l’atelier.',
      'Notre lutin est un peu différent : il écrit à votre enfant en personne, se cache chaque matin dans un endroit nouveau et laisse un message dans chacune de ses cachettes. Il n’y a jamais deux journées pareilles, et c’est ce qui rend la veille de Noël si spéciale.'
    ] },
    lang: 'fr',
    path: '/fr/lutin',
    ctaHref: '/fr/start',
    related: [],
    characterId: 'duende_chispa',
    short: 'le lutin espiègle',
    title: 'Discuter avec le lutin de Noël espiègle en ligne',
    description: 'Une discussion privée avec un lutin de Noël espiègle qui écrit à votre enfant en l’appelant par son prénom, change de cachette chaque matin et fait des bêtises chaque nuit. Un lien suffit. Gratuit pour le moment.',
    h1: 'Discutez avec le lutin espiègle : une nouvelle cachette chaque matin',
    lead: 'Votre enfant ouvre un lien privé et trouve le lutin, qui le salue par son prénom et lui raconte la bêtise de la nuit. Chaque nuit une espièglerie, chaque matin une nouvelle cachette. Vous choisissez le nom du lutin et le moment. Rien à télécharger.',
    who: 'le lutin espiègle',
    steps: [
      ['Ouvrez le portail', 'Il suffit du prénom de votre enfant et de choisir le lutin. Vous pouvez aussi lui donner un nom. Une minute.'],
      ['Donnez-lui son lien privé', 'C’est un lien rien qu’à lui : ouvrez-le sur le téléphone ou la tablette et le lutin le salue par son prénom.'],
      ['Répondez en tant que lutin', 'Depuis votre espace, vous voyez la discussion et répondez avec du texte, des photos ou des vidéos. Si vous manquez d’idées, il y a de nombreuses bêtises à proposer chaque nuit.'],
    ],
    chat: [
      { from: 'personaje', text: 'Hi hi hi ! Bonjour, Léa ! Tu m’as trouvé ! Je suis un lutin très espiègle, et je suis venu passer Noël chez toi.' },
      { from: 'ninio', text: 'Où es-tu caché aujourd’hui ?' },
      { from: 'personaje', text: 'Indice : ça a un rapport avec quelque chose qu’on peut ouvrir et fermer. Hic ! Regarde bien, Léa.' },
    ],
    ideas: [
      { situation: 'Premier salut', text: 'Hi hi hi ! Bonjour, [Prénom] ! Je suis venu du pôle Nord pour passer Noël avec toi. Tu viens me chercher ?' },
      { situation: 'Espièglerie', text: 'Cette nuit, j’ai mangé tout un paquet de biscuits au fromage et j’ai le hoquet, [Prénom] ! Hic ! Regarde bien où je suis aujourd’hui.' },
      { situation: 'Découvert', text: 'Oh non, tu m’as trouvé, [Prénom] ! Tu es plus rapide qu’un lutin de course. Demain, je me cacherai mieux.' },
      { situation: 'Bonjour', text: 'Bonjour, [Prénom] ! Cette nuit, je me suis enroulé dans le papier cadeau. Tu peux m’aider à en sortir ?' },
    ],
    countdown: { title: 'Le lutin espiègle s’en va dans…', dateText: 'Réveillon de Noël · 24 décembre', month: 12, day: 24 },
    extra: {
      title: 'Chaque nuit une espièglerie, chaque matin une cachette',
      text: 'Le lutin reste jusqu’au réveillon et écrit à votre enfant chaque matin, avec une idée nouvelle sur l’endroit où il s’est caché. Vous pouvez raconter la bêtise avec vos mots et envoyer une photo de la scène : le lutin répond comme si elle était vraiment arrivée.',
    },
    faq: [
      { q: 'Comment discuter avec le lutin de Noël en ligne ?', a: 'Créez le portail de votre enfant, choisissez le lutin et donnez-lui son lien privé. Le lutin le salue par son prénom et lui répond dans la discussion, en temps réel.' },
      { q: 'La discussion avec le lutin est-elle gratuite ?', a: '__FREE__' },
      { q: 'Faut-il télécharger une appli ?', a: FR_NOAPP },
      { q: 'Est-ce sûr pour mon enfant ?', a: FR_SAFE },
      { q: 'Depuis quel téléphone dois-je répondre ?', a: FR_PANEL },
    ],
  },
};
