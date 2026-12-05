import type { Landing } from '@/lib/seoLandings';

/** Landings de la Befana (italiano) y de Saint Nicolas (francés). A los padres, de «usted» (Lei / vous); sin voces. */
const IT_NOAPP = 'No. Funziona dal browser del telefono, del tablet o del computer, con un link. Se vuole, può aggiungerlo alla schermata iniziale per aprirlo come un’app.';
const IT_SAFE = 'Chiediamo solo il nome di battesimo del bambino: mai cognome, indirizzo o telefono. Non ci sono account né password: il portale si apre con un link privato che ha solo chi decide Lei. La conversazione si cancella da sola dopo 45 giorni, o a fine festività (10 gennaio) se la data è successiva, e può eliminarla prima.';
const IT_PANEL = 'Dal Suo. Ha un pannello privato con la conversazione in diretta e risponde come il personaggio, con testo, foto o video. Il bambino usa il suo link sul suo telefono o tablet.';
const FR_NOAPP = 'Non. Tout fonctionne depuis le navigateur du téléphone, de la tablette ou de l’ordinateur, avec un lien. Si vous le souhaitez, vous pouvez l’ajouter à l’écran d’accueil pour l’ouvrir comme une appli.';
const FR_SAFE = 'Nous ne demandons que le prénom de l’enfant : jamais de nom de famille, d’adresse ni de téléphone. Il n’y a ni compte ni mot de passe : le portail s’ouvre avec un lien privé que seules les personnes que vous choisissez possèdent. La discussion est supprimée automatiquement au bout de 45 jours, ou après les fêtes (10 janvier) si cette date est postérieure, et vous pouvez la supprimer avant.';
const FR_PANEL = 'Depuis le vôtre. Vous avez un espace privé avec la discussion en direct et vous répondez en tant que personnage, avec du texte, des photos ou des vidéos. L’enfant utilise son propre lien sur son téléphone ou sa tablette.';

export const ITFR_LANDINGS: Record<'befana' | 'saint-nicolas', Landing> = {
  befana: {
    id: 'befana',
    lang: 'it',
    path: '/it/befana',
    ctaHref: '/it/start',
    related: [],
    characterId: 'befana',
    short: 'La Befana',
    title: 'Chat con la Befana online per bambini',
    description: 'Una chat privata in cui la Befana scrive al suo piccolo per nome: la calza, i dolci e la notte dell’Epifania. Si apre con un link, senza scaricare nulla. Gratis per ora.',
    h1: 'Parla con la Befana in chat: un messaggio magico per il suo piccolo',
    lead: 'Suo figlio o sua figlia apre un link privato sul suo telefono o tablet e trova la Befana ad aspettarlo: lo saluta per nome, gli racconta del suo viaggio sulla scopa e gli risponde al momento. È Lei a decidere cosa dice e quando. Senza scaricare nulla.',
    who: 'la Befana',
    steps: [
      ['Apra il portale', 'Basta il nome di battesimo di suo figlio o di sua figlia e la scelta della Befana. Un minuto.'],
      ['Gli dia il suo link privato', 'È un link solo suo: lo apra sul telefono o sul tablet del bambino e la Befana lo saluta per nome.'],
      ['Risponda come la Befana', 'Dal pannello vede la conversazione e risponde con testo, foto o video. Se non sa cosa dire, ci sono idee di messaggi per ogni momento.'],
    ],
    chat: [
      { from: 'personaje', text: 'Ciao, Luca! Sono la Befana. Sono scesa dal camino con la fuliggine sul naso e la scopa in mano. Mi hai scritto!' },
      { from: 'ninio', text: 'Sì! Mi porti i dolci?' },
      { from: 'personaje', text: 'Ogni notte porto dolci ai bambini buoni, e tu sei sulla mia lista. Che cosa ti piace mangiare?' },
    ],
    ideas: [
      { situation: 'Primo saluto', text: 'Ciao, [Nome]! Sono la Befana. Sto preparando la mia scopa e la calza per la notte dell’Epifania. Come stai?' },
      { situation: 'Per fare il bravo', text: 'Mi hanno raccontato che hai aiutato in casa, [Nome]. La Befana ne è molto felice: i bambini bravi ricevono la calza più piena.' },
      { situation: 'Vigilia dell’Epifania', text: 'Stanotte volo sopra la tua città, [Nome]. Appendi la calza e vai a dormire presto: la Befana passa quando tutti sognano.' },
      { situation: 'La mattina della Befana', text: 'Buongiorno, [Nome]! Stanotte sono passata da casa tua. Hai guardato nella calza?' },
    ],
    countdown: { title: 'La Befana arriva tra…', dateText: 'Notte dell’Epifania · 5 gennaio', month: 1, day: 5 },
    story: {
      title: 'La storia della Befana',
      paragraphs: [
        'Secondo la tradizione, i Re Magi cercavano la strada per Betlemme e chiesero indicazioni a una vecchina. Lei non li accompagnò, ma poi se ne pentì e partì a cercarli con un sacco di dolci. Non li trovò mai, e da allora vola ogni anno nella notte dell’Epifania a lasciare doni a tutti i bambini.',
        'Il suo nome viene da «Epifania», la festa del 6 gennaio. Arriva con la scopa, vestita di stracci e con la fuliggine sul naso, e riempie le calze appese al camino di dolci per i bambini buoni e di carbone dolce per i più birichini.',
        'In molte città italiane, la mattina del 6 gennaio ci sono feste, mercatini e la Befana che scende dai campanili, come tradizione vuole.',
      ],
    },
    extra: {
      title: 'Una tradizione italiana, in italiano',
      text: 'La Befana arriva nella notte tra il 5 e il 6 gennaio e riempie le calze di dolci. Con questo portale suo figlio può chiacchierare con lei prima di quella notte, tutto in italiano e in una conversazione privata.',
    },
    faq: [
      { q: 'Come si fa a parlare con la Befana in chat?', a: 'Crei il portale di suo figlio, scelga la Befana e gli dia il suo link privato. La Befana lo saluta per nome e gli risponde in chat, in tempo reale.' },
      { q: 'È gratis la chat con la Befana?', a: '__FREE__' },
      { q: 'Devo scaricare un’app?', a: IT_NOAPP },
      { q: 'È sicuro per mio figlio?', a: IT_SAFE },
      { q: 'Da quale telefono rispondo?', a: IT_PANEL },
    ],
  },
  'saint-nicolas': {
    id: 'saint-nicolas',
    lang: 'fr',
    path: '/fr/saint-nicolas',
    ctaHref: '/fr/start',
    related: [],
    characterId: 'san_nicolas',
    short: 'Saint Nicolas',
    title: 'Discuter avec Saint Nicolas en ligne',
    description: 'Une discussion privée où Saint Nicolas écrit à votre enfant en l’appelant par son prénom : chocolats, mandarines et pain d’épices. Un simple lien, rien à télécharger. Gratuit pour le moment.',
    h1: 'Discutez avec Saint Nicolas : un message magique pour votre enfant',
    lead: 'Votre enfant ouvre un lien privé sur son téléphone ou sa tablette et trouve Saint Nicolas qui l’attend : il le salue par son prénom, lui parle de sa hotte et lui répond sur-le-champ. C’est vous qui décidez de ce qu’il dit et quand. Rien à télécharger.',
    who: 'Saint Nicolas',
    steps: [
      ['Ouvrez le portail', 'Il suffit du prénom de votre enfant et de choisir Saint Nicolas. Une minute.'],
      ['Donnez-lui son lien privé', 'C’est un lien rien qu’à lui : ouvrez-le sur le téléphone ou la tablette de l’enfant et Saint Nicolas le salue par son prénom.'],
      ['Répondez en tant que Saint Nicolas', 'Depuis votre espace, vous voyez la discussion et répondez avec du texte, des photos ou des vidéos. Si vous manquez d’idées, des suggestions de messages vous attendent.'],
    ],
    chat: [
      { from: 'personaje', text: 'Bonjour, Léa ! C’est moi, Saint Nicolas. Je viens de descendre du ciel avec ma hotte pleine de friandises. Tu m’as écrit !' },
      { from: 'ninio', text: 'Oui ! Tu vas passer chez moi ?' },
      { from: 'personaje', text: 'Dis-moi, est-ce que tu as été sage ce mois-ci, Léa ? Ton nom est sur ma liste.' },
    ],
    ideas: [
      { situation: 'Premier salut', text: 'Bonjour, [Prénom] ! C’est Saint Nicolas. Je prépare ma hotte pour la nuit du 5 au 6 décembre. Comment vas-tu ?' },
      { situation: 'Pour qu’il soit sage', text: 'On m’a dit que tu avais aidé à la maison, [Prénom]. Saint Nicolas en est très content : les enfants sages ont la plus belle surprise.' },
      { situation: 'La veille de la Saint-Nicolas', text: 'Ce soir, je passe dans ta ville, [Prénom]. Prépare tes chaussons et va te coucher tôt : je passe quand tout le monde dort.' },
      { situation: 'Le matin des cadeaux', text: 'Bonjour, [Prénom] ! Cette nuit, je suis passé chez toi. As-tu regardé près de tes chaussons ?' },
    ],
    countdown: { title: 'Saint Nicolas arrive dans…', dateText: 'Nuit de la Saint-Nicolas · 5 décembre', month: 12, day: 5 },
    story: {
      title: 'L’histoire de saint Nicolas',
      paragraphs: [
        'Nicolas était évêque de Myre, dans l’actuelle Turquie, au IVe siècle. On raconte qu’il aidait en secret les familles qui avaient peu, en laissant des pièces la nuit pour que personne ne sache qui les avait déposées.',
        'Une chanson célèbre en Lorraine et dans le nord de la France raconte aussi comment il aurait sauvé trois enfants perdus. C’est pour cela qu’il est devenu le grand ami des enfants.',
        'Chaque 6 décembre, dans l’est et le nord de la France, les enfants laissent leurs chaussures près de la cheminée, avec une carotte pour son âne, et trouvent le lendemain des friandises, des mandarines et du pain d’épices.',
      ],
    },
    extra: {
      title: 'Une tradition d’ici, dans votre langue',
      text: 'Saint Nicolas passe dans la nuit du 5 au 6 décembre, notamment dans l’Est de la France. Avec ce portail, votre enfant peut discuter avec lui avant ce soir-là, en français et dans une discussion privée.',
    },
    faq: [
      { q: 'Comment discuter avec Saint Nicolas en ligne ?', a: 'Créez le portail de votre enfant, choisissez Saint Nicolas et donnez-lui son lien privé. Saint Nicolas le salue par son prénom et lui répond dans la discussion, en temps réel.' },
      { q: 'La discussion avec Saint Nicolas est-elle gratuite ?', a: '__FREE__' },
      { q: 'Faut-il télécharger une appli ?', a: FR_NOAPP },
      { q: 'Est-ce sûr pour mon enfant ?', a: FR_SAFE },
      { q: 'Depuis quel téléphone dois-je répondre ?', a: FR_PANEL },
    ],
  },
};
