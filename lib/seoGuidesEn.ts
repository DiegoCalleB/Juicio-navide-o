import type { Guide } from '@/lib/seoGuides';

/**
 * English high-intent guides (12 Dec 2026): personalized Santa message and audio, elf messages,
 * Tooth Fairy message and the family-controlled alternative to an AI Santa video call.
 * Native copy, not a template translation. Citable facts, dated December 2026: the portal takes
 * about 1 minute to open, only the child's first name is asked, conversations are deleted after
 * 45 days or after the holidays, and it is free for now with no card.
 */

const FREE = '__FREE__';
const PUBLISHED = '2026-12-12';
const PUBLISHED_LABEL = '12 December 2026';

export type GuideEnId =
  | 'personalized-santa-message'
  | 'personalized-santa-audio'
  | 'elf-messages'
  | 'tooth-fairy-message'
  | 'santa-video-call-alternative';

export const GUIDES_EN: Record<GuideEnId, Guide> = {
  'personalized-santa-message': {
    id: 'personalized-santa-message', lang: 'en',
    path: '/en/personalized-santa-message',
    short: 'Personalized Santa message',
    title: 'Personalized Santa message with your child’s name',
    description: 'Santa writes to your child by name in a private chat. You write and schedule every message, with Santa’s voice if you like. No app, no account, free for now.',
    h1: 'A personalized Santa message that says your child’s name',
    lead: 'Santa greets your child by name in their own private chat, and every word is written by you. Opening the portal takes about 1 minute, only their first name is needed, and as of December 2026 it is free with no card.',
    characterId: 'papa_noel',
    ctaLabel: 'Create my child’s magic portal',
    published: PUBLISHED, publishedLabel: PUBLISHED_LABEL,
    sections: [
      {
        h2: 'How it works in 3 steps',
        list: [
          { label: '1. Open their portal', text: 'Just your child’s first name and Santa as the character. About 1 minute, in the browser, nothing to download.' },
          { label: '2. Give them their private link', text: 'A link that is only theirs. Santa greets them by name in their chat on a phone or tablet.' },
          { label: '3. You write the messages', text: 'From your panel you write what Santa says, with their name, likes and little stories, and choose when it arrives and whether it carries Santa’s voice.' },
        ],
      },
      {
        h2: 'Message ideas to copy',
        list: [
          { label: 'First hello', text: '“Ho, ho, ho! Hello, [Name]. It’s Santa, writing from the North Pole. The elves have told me very good things about you. How has your year been?”' },
          { label: 'Reply to their letter', text: '“[Name], I read your letter in the workshop and loved your drawing. I have written your wishes in my golden notebook, without promising anything: the elves are working hard.”' },
          { label: 'A kind nudge', text: '“I heard today was a hard day, [Name]. It happens to everyone. Tomorrow is a new day and I trust you to try your best.”' },
          { label: 'Christmas Eve', text: '“Tonight I will pass by your house, [Name]. Leave a little milk and a biscuit, and go to sleep early: I can only come in while children are asleep.”' },
          { label: 'Christmas morning', text: '“Merry Christmas, [Name]! I stopped by last night while you were sleeping. Thank you for the biscuits and for looking after your family so well.”' },
        ],
      },
      {
        h2: 'Why it feels real',
        paras: [
          'What convinces a child is not a special effect, it is detail: their name said twice, one good thing they did this week, their pet’s name, a hint from their letter without promising any present. Because you write the text, every message is unique and never says anything you would not want said.',
          'Privacy, in numbers: only the first name is asked, never a surname, address or phone number. There are no accounts or passwords, and conversations are deleted after 45 days or after the holidays.',
        ],
      },
    ],
    faq: [
      { q: 'How do I get a personalized Santa message with my child’s name?', a: 'Open their portal with just their first name, choose Santa, and write the message from your panel. It arrives in their private chat when you decide, with Santa’s voice if you switch it on. ' + FREE },
      { q: 'Is it a live call or video call with Santa?', a: 'No. It is a private chat where you write the messages. Nobody improvises with your child, and there is no camera.' },
      { q: 'What data do you ask for?', a: 'Only the first name. No surname, address or phone number, and no account: the portal opens with a private link.' },
      { q: 'How much does it cost?', a: FREE },
      { q: 'Do I need to download an app?', a: 'No. It works in the browser on a phone, tablet or computer.' },
    ],
    links: [
      { href: '/en/personalized-santa-audio', label: 'Personalized Santa audio: scripts and how long it should be' },
      { href: '/en/santa-claus', label: 'Chat with Santa Claus' },
      { href: '/en/santa-video-call-alternative', label: 'Santa video call or family-controlled chat?' },
      { href: '/en/elf-messages', label: 'Elf messages to copy every morning' },
    ],
  },
  'personalized-santa-audio': {
    id: 'personalized-santa-audio', lang: 'en',
    path: '/en/personalized-santa-audio',
    short: 'Personalized Santa audio',
    title: 'Personalized Santa audio with your child’s name',
    description: 'Santa greets your child by name with an audio message you write yourself. Private chat, no app or account. Scripts to copy and length by age. Free for now.',
    h1: 'A personalized Santa audio that says your child’s name',
    lead: 'You write the words and Santa says them with his voice, inside your child’s private chat. Opening the portal takes about 1 minute and, as of December 2026, it is free with no card.',
    characterId: 'papa_noel',
    ctaLabel: 'Create my child’s magic portal',
    published: PUBLISHED, publishedLabel: PUBLISHED_LABEL,
    sections: [
      {
        h2: 'How it works in 3 steps',
        list: [
          { label: '1. Open their portal', text: 'Just their first name and Santa as the character. About 1 minute, nothing to download.' },
          { label: '2. Give them their private link', text: 'It opens in the browser on the family phone or tablet. Santa greets them by name.' },
          { label: '3. Write the audio', text: 'From your panel you write the text and choose written message or Santa’s voice, now or scheduled for Christmas Eve.' },
        ],
      },
      {
        h2: 'Santa audio scripts to copy',
        list: [
          { label: 'First hello', text: '“Ho, ho, ho! Hello, [Name]. It’s Santa, writing from the North Pole. The elves have told me very good things about you.”' },
          { label: 'Reply to their letter', text: '“[Name], I read your letter in the workshop. I loved your drawing and I have noted your wishes in my golden notebook, without promising anything.”' },
          { label: 'Christmas Eve', text: '“Tonight I will pass by your house, [Name]. Leave a little milk and a biscuit, and sleep early: I can only come in while children are asleep.”' },
          { label: 'Christmas morning', text: '“Merry Christmas, [Name]! Thank you for the biscuits and for looking after your family so well.”' },
        ],
      },
      {
        h2: 'How long should the audio be, by age?',
        list: [
          { label: 'Ages 3 to 5', text: 'Very short, warm sentences: their name, one concrete good thing and a goodbye. About 15 seconds is enough.' },
          { label: 'Ages 6 to 8', text: '20 to 30 seconds works well: name, one detail from their year, a question and a closing. This is the age that replays it most.' },
          { label: 'Ages 9 to 10', text: 'Short and funny beats long. The personal detail is what convinces, not the length.' },
        ],
      },
      {
        h2: 'What makes it feel real',
        paras: ['Santa knowing things only someone who knows your child would know: their name, a good deed from this week, a pet or sibling’s name, a hint from their letter without promising a present. You write every word, so the audio never says anything you would not want. Only the first name is asked, and conversations are deleted after 45 days or after the holidays.'],
      },
    ],
    faq: [
      { q: 'How do I make a Santa audio with my child’s name?', a: 'Open their portal with just their first name, choose Santa, and write the audio text from your panel. It arrives in their private chat with Santa’s voice, when you decide. ' + FREE },
      { q: 'Is it a live call with Santa?', a: 'No. It is an audio message inside a private chat: you write the text and nobody improvises with your child. You can schedule it for Christmas Eve or send it straight away.' },
      { q: 'What data do you ask for?', a: 'Only the first name. Never a surname, address or phone number, and no accounts or passwords.' },
      { q: 'How much does the Santa audio cost?', a: FREE },
      { q: 'Do I need an app?', a: 'No. Everything works in the browser on a phone, tablet or computer.' },
    ],
    links: [
      { href: '/en/personalized-santa-message', label: 'Personalized Santa message: ideas to copy' },
      { href: '/en/santa-claus', label: 'Chat with Santa Claus' },
      { href: '/en/santa-video-call-alternative', label: 'Santa video call or family-controlled chat?' },
    ],
  },
  'elf-messages': {
    id: 'elf-messages', lang: 'en',
    path: '/en/elf-messages',
    short: 'Elf messages',
    title: 'Elf messages to copy every morning',
    description: 'Ready-to-copy messages from the mischievous elf for every morning of December, plus a private chat where the elf writes to your child by name. Free for now.',
    h1: 'Elf messages for every morning, ready to copy',
    lead: 'The mischief is done but the note is missing: here are elf messages for arrival, every morning and goodbye. In Línea Mágica the elf can also write to your child by name in a private chat, with messages you control. As of December 2026 it is free with no card.',
    characterId: 'duende_chispa',
    ctaLabel: 'Create my child’s magic portal',
    published: PUBLISHED, publishedLabel: PUBLISHED_LABEL,
    sections: [
      {
        h2: 'Arrival and welcome messages',
        list: [
          { label: 'Arrival letter', text: '“Hello, [Name]! I’m Chispa, the elf your family chose to spend December with you. I will hide somewhere new every night. Can you find me?”' },
          { label: 'First morning', text: '“Good morning, [Name]! I slept in the fruit bowl. The oranges told me you have been very kind this week.”' },
          { label: 'The rules', text: '“One elf rule, [Name]: you can look at me and talk to me, but please don’t touch me, or my magic needs a whole day to recharge.”' },
        ],
      },
      {
        h2: 'Short morning notes',
        list: [
          { label: 'After a tidy room', text: '“I saw your tidy room from the shelf, [Name]. Santa has been told.”' },
          { label: 'After a hard day', text: '“Yesterday was tricky, [Name]. Even elves have grumpy days. Today we try again.”' },
          { label: 'Counting down', text: '“Only a few sleeps left, [Name]. The reindeer are practising their landing.”' },
          { label: 'A tiny challenge', text: '“Elf mission for today, [Name]: make someone at home smile before dinner.”' },
        ],
      },
      {
        h2: 'Goodbye message',
        paras: ['“Tonight I fly back to the North Pole with Santa, [Name]. Thank you for the laughs, the hiding places and the biscuits. I will tell Santa everything good you did. See you next December!” A goodbye note on Christmas Eve or Christmas morning closes the tradition gently, especially for younger children.'],
      },
      {
        h2: 'The elf in their private chat',
        paras: ['Notes on paper are lovely, and a chat adds the surprise of the elf writing by name. Opening the portal takes about 1 minute, only the first name is asked, you write and schedule every message, and conversations are deleted after 45 days or after the holidays.'],
      },
    ],
    faq: [
      { q: 'What should the elf’s first message say?', a: 'Introduce the elf by name, say who sent them, explain where they will hide and one simple rule, such as looking but not touching. Keep it short for young children.' },
      { q: 'When does the elf arrive and leave?', a: 'In many families the elf arrives on 1 December and leaves on Christmas Eve or Christmas morning. Your family can choose the dates that fit.' },
      { q: 'Can the elf write to my child by name?', a: 'Yes. Open their portal, choose the elf and write the messages from your panel; they arrive in a private chat, with the elf’s voice if you like. ' + FREE },
      { q: 'What data do you ask for?', a: 'Only the first name. No account, no surname, no address.' },
    ],
    links: [
      { href: '/en/elf', label: 'Chat with the mischievous elf' },
      { href: '/en/personalized-santa-message', label: 'Personalized Santa message ideas' },
      { href: '/en/tooth-fairy-message', label: 'Tooth Fairy message for the night a tooth falls out' },
    ],
  },
  'tooth-fairy-message': {
    id: 'tooth-fairy-message', lang: 'en',
    path: '/en/tooth-fairy-message',
    short: 'Tooth Fairy message',
    title: 'Tooth Fairy message with your child’s name',
    description: 'A Tooth Fairy message for the night a tooth falls out, written by you and delivered in a private chat by name. Ideas to copy, first tooth and tricky nights. Free for now.',
    h1: 'A Tooth Fairy message that says your child’s name',
    lead: 'For the night a tooth falls out: the Tooth Fairy writes to your child by name in a private chat, with words you write and schedule. Opening the portal takes about 1 minute and, as of December 2026, it is free with no card.',
    characterId: 'tooth_fairy',
    ctaLabel: 'Create my child’s magic portal',
    published: PUBLISHED, publishedLabel: PUBLISHED_LABEL,
    sections: [
      {
        h2: 'Messages to copy',
        list: [
          { label: 'First tooth', text: '“Hello, [Name]! Your very first tooth! I flew in through the moonlight to collect it. You were so brave. Look under your pillow in the morning.”' },
          { label: 'A wobbly one at last', text: '“That tooth held on for weeks, [Name]! Thank you for looking after it so well. I have left you a little surprise.”' },
          { label: 'Swallowed or lost tooth', text: '“Don’t worry, [Name], I know the tooth fell out even if it went missing. Fairies can tell. Your surprise is still coming.”' },
          { label: 'Last baby tooth', text: '“Your last baby tooth, [Name]. What a collection we have made together. Grown-up teeth now: keep brushing twice a day!”' },
        ],
      },
      {
        h2: 'How to prepare the night',
        list: [
          { label: 'Tooth under the pillow', text: 'In a small envelope or box, so it is easy to find in the dark and does not get lost in the sheets.' },
          { label: 'A short note from your child', text: 'One line is enough. Replying to something specific is what makes the Fairy feel real.' },
          { label: 'Keep it consistent', text: 'Similar surprise each time avoids comparisons between siblings and between teeth.' },
        ],
      },
      {
        h2: 'Why a chat works all year',
        paras: ['Teeth do not fall out to a Christmas timetable. A private chat lets the Tooth Fairy write on the exact night, by name, with a detail only your family knows. Only the first name is asked, there is no account, and conversations are deleted after 45 days or after the holidays.'],
      },
    ],
    faq: [
      { q: 'What should a Tooth Fairy message say?', a: 'Their name, which tooth it was, one brave or funny detail, and where to look in the morning. Two or three sentences is plenty.' },
      { q: 'What if the tooth was swallowed or lost?', a: 'Leave a note explaining what happened and let the Fairy reply that she knows. The surprise can still arrive as usual.' },
      { q: 'Can the Tooth Fairy write to my child by name?', a: 'Yes. Open their portal, choose the Tooth Fairy and write the message from your panel. ' + FREE },
      { q: 'What data do you ask for?', a: 'Only the first name. Never a surname, address or phone number.' },
    ],
    links: [
      { href: '/en/tooth-fairy', label: 'Chat with the Tooth Fairy' },
      { href: '/en/personalized-santa-message', label: 'Personalized Santa message ideas' },
      { href: '/en/elf-messages', label: 'Elf messages to copy every morning' },
    ],
  },
  'santa-video-call-alternative': {
    id: 'santa-video-call-alternative', lang: 'en',
    path: '/en/santa-video-call-alternative',
    short: 'Santa video call alternative',
    title: 'Santa video call or family-controlled chat?',
    description: 'An honest comparison: AI Santa video calls that improvise versus a private chat where your family writes every message. Data, camera, price and control compared.',
    h1: 'Santa video call, or a chat your family controls?',
    lead: 'Some services put an AI Santa on a live call with your child. Línea Mágica does the opposite: a private chat where Santa writes by name and every message is written and scheduled by your family. As of December 2026 it is free with no card.',
    characterId: 'papa_noel',
    ctaLabel: 'Create my child’s magic portal',
    published: PUBLISHED, publishedLabel: PUBLISHED_LABEL,
    sections: [
      {
        h2: 'The honest comparison',
        list: [
          { label: 'Who speaks?', text: 'AI call: a model improvises answers in real time. Family chat: you write each message, so nothing is said that you did not choose.' },
          { label: 'Camera and microphone', text: 'AI call: usually needs camera and microphone access. Family chat: no camera, no recording of your child.' },
          { label: 'Data asked', text: 'AI call: often an account and a child profile. Family chat: only the first name, no account or password.' },
          { label: 'Timing', text: 'AI call: a booked slot your child must be ready for. Family chat: messages arrive when you schedule them, including Christmas Eve.' },
          { label: 'Price', text: 'AI call: commonly paid minutes or a package. Family chat: free for now, no card, with voluntary support.' },
          { label: 'Deletion', text: 'Family chat: conversations are deleted after 45 days or after the holidays, and you can delete sooner.' },
        ],
      },
      {
        h2: 'When a video call might suit you',
        paras: ['If your child is older, loves performing and you are happy supervising a live AI conversation, a video call can be fun. The trade-off is control: you cannot preview an improvised answer, and the magic depends on the model staying in character.'],
      },
      {
        h2: 'When the family chat suits you better',
        paras: ['If your child is young, shy, or likely to ask the one question you dread, writing the messages yourself keeps the story exactly as your family tells it. Santa still greets them by name, can send audio with his voice, and replies to their letter with details only you know. Opening the portal takes about 1 minute.'],
      },
    ],
    faq: [
      { q: 'Is Línea Mágica a Santa video call?', a: 'No. It is a private chat without camera or live calls. You write Santa’s messages and can add his voice as audio.' },
      { q: 'Does an AI improvise with my child?', a: 'No. Every message is written by a family adult from a private panel.' },
      { q: 'What data do you ask for?', a: 'Only the first name. No surname, address, phone number or account.' },
      { q: 'How much does it cost?', a: FREE },
    ],
    links: [
      { href: '/en/personalized-santa-message', label: 'Personalized Santa message ideas' },
      { href: '/en/personalized-santa-audio', label: 'Personalized Santa audio scripts' },
      { href: '/en/santa-claus', label: 'Chat with Santa Claus' },
    ],
  },
};
