import type { CharacterId, CharacterProfile } from './characters';

/**
 * Textos en inglés de los personajes que se ofrecen en inglés: Santa y el elfo.
 * Escritos a mano (no traducidos por máquina) y sin marcas registradas: «elf» a secas, nunca «Elf on the Shelf».
 * Marcas: {child} = nombre del peque, {elf} = nombre que le pone la familia (por defecto «Sparkle»).
 * No tiene marcas de género: en inglés el elfo habla en primera persona y no hace falta.
 */
export const EN_CHARACTER_IDS: CharacterId[] = ['duende_chispa', 'papa_noel', 'tooth_fairy'];

type EnProfile = Partial<CharacterProfile>;

const SANTA: EnProfile = {
  name: 'Santa Claus',
  shortName: 'Santa',
  audience: 'Santa',
  deName: 'from Santa',
  tagline: 'From the North Pole, with his reindeer',
  busyAck: "Ho, ho, ho! I got your message, {child}. I'm very busy in the workshop right now, but I'll write back as soon as I can.",
  placeLabel: 'the North Pole',
  selfIntro: "I'm Santa Claus",
  avatarTap: 'Ho, ho, ho!',
  intro: {
    connecting: 'Connecting to the North Pole…',
    ready: 'The line to the North Pole is open',
    button: "Open Santa's message",
  },
  typingQuips: ['is wiping his little glasses…', 'is typing very slowly with his gloves on…', 'is writing with Rudolph peeking over his shoulder…'],
  plans: [
    {
      id: 'christmas-eve',
      label: 'Christmas Eve',
      date: '12-24',
      items: [
        { time: '18:30', text: `Ho, ho, ho! I'm loading the sleigh, {child}. The elves helped me pack all the presents and Rudolph is so excited he can't stand still.` },
        { time: '21:00', text: `Rudolph and I are taking off from the North Pole now, {child}. Brrr, it's chilly up here! Get the carrots ready and go to bed nice and early.` },
        { time: '22:30', text: `I'm flying over your town right now, {child}. I can see the twinkly lights on every house. Fall asleep soon, because I can't come in if you're awake. Ho, ho, ho!` },
      ],
    },
    {
      id: 'christmas-morning',
      label: 'Christmas morning',
      date: '12-25',
      items: [
        { time: '08:30', surprise: true, text: `Merry Christmas, {child}! Last night I stopped by your house and left your presents by the tree. Before you open them, tell me: did you sleep well?` },
        { time: '11:00', text: `What was your favorite thing, {child}? Tell me all about it, because the elves and I can't wait to hear. Ho, ho, ho!` },
      ],
    },
  ],
  photoReplies: [
    `What a lovely drawing, {child}! I'm going to hang it on the wall of my workshop, right next to all the other children's pictures.`,
    `Ho, ho, ho! The elves' jaws dropped when they saw your picture, {child}. You did such a good job!`,
    `Rudolph says he loves it. I'm tucking it into my coat pocket to show Mrs. Claus.`,
    `Thank you for showing me, {child}. What's your favorite part of what you made?`,
  ],
  moments: [
    {
      id: 'primero',
      label: 'First hello',
      tip: 'The first one counts the most: send it as soon as your child opens the link.',
      replies: [
        `Ho, ho, ho! {child}? Is it really you? An elf told me you were going to write and I almost spilled my hot chocolate!`,
        `I'm sitting in my big chair in the workshop, with warm boots on and elves wrapping presents all around me. How are you, {child}?`,
        `Your name is in my big book, {child}. And I'll tell you a secret: it's on the page of the children who are being good.`,
      ],
    },
    {
      id: 'taller',
      label: 'Workshop news',
      replies: [
        `Ho, ho, ho! An elf tried a candy from the workshop and his tongue turned green. He can't stop giggling, {child}.`,
        `My beard got tangled in a garland, {child}. The elves have been trying to untangle me for ages. Ho, ho, ho!`,
        `The elves filled my boots with glitter. I'm leaving sparkles all over the North Pole, {child}.`,
        `Rudolph got a little jealous because I'm writing to you today. I gave him an extra carrot to cheer him up, {child}.`,
      ],
    },
    {
      id: 'preguntas',
      label: 'Questions',
      tip: "Ask out of curiosity, not like an interrogation. What they share is for helping them, never for scolding: if they feel judged, they'll stop telling you.",
      replies: [
        `What was the best moment of your year, {child}? The elves write down the nicest ones in a notebook.`,
        `Tell me, what do you like to do most when you play, {child}? That way I know which presents would make you happiest.`,
        `Who has been your best friend this year? They're very lucky to have you.`,
        `Have you helped anyone this year, {child}? I love hearing about the kind things children do.`,
        `If you could make a wish that wasn't a toy, what would it be, {child}?`,
        `Is there anything worrying you or scaring you a little? You can tell me, and Mom and Dad too, because they love you very much.`,
      ],
    },
    {
      id: 'charla',
      label: 'Chat',
      replies: [
        `Ho, ho, ho! Hello, {child}. It's freezing here at the North Pole, but the reindeer are very happy.`,
        `I got your letter, {child}. The elves and I are reading it very carefully.`,
        `My elves tell me you've been very good this year, {child}. Keep it up!`,
        `Rudolph sends you a hello with his red nose. Will you leave him some carrots on Christmas Eve?`,
      ],
    },
    {
      id: 'nochebuena',
      label: 'Christmas Eve',
      replies: [
        `Ho, ho, ho! I'm setting off in the sleigh tonight, {child}. Go to bed early, because I can't come in if you're awake.`,
        `I'm delivering presents in your neighborhood right now, {child}. It's so chilly up here!`,
        `Rudolph ate the carrots you left, {child}. They were delicious! Thank you.`,
      ],
    },
    {
      id: 'manana',
      label: 'Christmas morning',
      tip: 'Use surprise mode for the "open your presents" message.',
      replies: [
        `Merry Christmas, {child}! Last night I stopped by your house and left your presents by the tree. Before you open them, tell me: did you sleep well?`,
        `Did you see how Rudolph nibbled the carrot? Look closely near the tree, {child}…`,
        `You can open your presents now, {child}! Open them with lots of excitement and say thank you to your family. Ho, ho, ho!`,
        `It's been a pleasure, {child}. See you next year. Merry Christmas!`,
      ],
    },
  ],
};

const ELF: EnProfile = {
  name: '{elf} the Elf',
  shortName: '{elf}',
  audience: '{elf}',
  deName: 'from {elf}',
  tagline: 'The mischievous elf who hides in your home',
  busyAck: "Shh, shh! I got your message, {child}. I'm hiding right now, getting up to some mischief, but I'll answer as soon as I'm out of my hiding spot.",
  placeLabel: "the elves' corner",
  selfIntro: "I'm {elf}, the mischievous elf",
  avatarTap: 'Hee, hee, hee!',
  intro: {
    connecting: 'Looking for {elf} all over the house…',
    ready: '{elf} has come out of hiding',
    button: "Open {elf}'s message",
  },
  typingQuips: ['is giggling quietly…', 'is typing with sugary fingers…', "is hiding so you can't see them typing…"],
  plans: [],
  photoReplies: [
    `Hee, hee, hee! You caught me, {child}! You're the best elf-finder in the whole world.`,
    `What a great picture! You hardly left me any time to hide, {child}.`,
    `I promise I'll hide better tomorrow. Although maybe you'll find me again, {child}!`,
  ],
  moments: [
    {
      id: 'primero',
      label: 'First hello',
      tip: 'Send it the morning your child "finds" the elf for the first time, or as soon as they open the link.',
      replies: [
        `Hee, hee, hee! {child}? You found me! I'm {elf}, a very mischievous elf, and I've come to spend Christmas at your house.`,
        `Every night I'll get up to different mischief and every morning I'll hide in a new spot. Will you come looking for me, {child}?`,
      ],
    },
    {
      id: 'travesuras',
      label: 'Mischief',
      tip: 'Tell it in your own words and, if you can, send a photo of the scene. The app only gives you ideas.',
      replies: [
        `Last night I ate a whole pile of cheese crackers and now I've got the hiccups, {child}! Hic! Look carefully for where I am today.`,
        `I did something really naughty today, {child}. Hint: it has to do with something you can open and close. Hic!`,
        `I played with your things while you were asleep, {child}. But I put them back almost where they were!`,
      ],
    },
    {
      id: 'pillado',
      label: 'You caught me',
      replies: [
        `Hee, hee, hee! You caught me, {child}! You're faster than a racing elf.`,
        `Oh no! I thought you wouldn't find me today. I'll hide better tomorrow, {child}.`,
      ],
    },
    {
      id: 'charla',
      label: 'Chat',
      replies: [
        `Shh, shh! Hello, {child}. I'm hiding, but I can hear you. Did you sleep well?`,
        `It smells like cookies and candy in my hiding spot, {child}. Don't tell anyone.`,
        `Today I fell asleep in the strangest place and your mom almost caught me. Good thing I'm so quick!`,
      ],
    },
  ],
  mischief: {
    startDate: '12-01',
    quick: [
      { id: 'dormido', title: 'Fast asleep', how: "Don't move them: cover them with a napkin or a tissue, like a blanket.", joke: "The perfect excuse for the day you forgot. You literally did nothing and it still counts.", suggestion: `Zzz! Sorry, {child}: last night I was so tired from all the mischief that I fell asleep right here. Did I snore a lot?` },
      { id: 'huelga', title: 'On strike', how: 'A little note beside them that says: "ON STRIKE. I want more cookies."', joke: 'One sign and you\'re done. It also helps you negotiate breakfast.', suggestion: `I'm on strike today, {child}. My demands: one cookie, one hug and one drawing. When you've done them, I'll go back to mischief.` },
      { id: 'resfriado', title: 'Polar cold', how: 'Leave them where they are with a crumpled tissue beside them.', joke: "Even elves get sniffly. Your little one will spend the day looking after them (and you'll stay relaxed).", suggestion: `Achoo! I think I caught a cold from all that frost, {child}. I'm staying still today. Will you take care of me a little?` },
      { id: 'libro', title: 'Secret reading', how: 'Put the first book or story you can grab in front of them, open.', joke: 'Zero preparation, and you get to promote reading as a bonus.', suggestion: `I found this book last night and couldn't stop reading, {child}. Will you tell me how it ends?` },
      { id: 'peluche', title: 'Teddy hug', how: 'Sit them hugging the nearest stuffed toy.', joke: 'The cutest thing of the month in three seconds.', suggestion: `It was cold last night and your teddy gave me a huge hug, {child}. We're best friends now.` },
      { id: 'galleta', title: 'Caught with a cookie', how: 'Put a cookie, a cereal piece or a crumb in their hand.', joke: 'The classic "it wasn\'t me" with the evidence in hand.', suggestion: `It wasn't me, {child}. This cookie was already in my hand when I woke up. What a mystery, right?` },
      { id: 'calcetin', title: 'Stuck in a sock', how: 'Pop them into a (clean, please) sock with their head sticking out.', joke: 'Sock plus elf equals guaranteed giggles. Christmas math.', suggestion: `I climbed into your sock to keep warm and now I can't get out, {child}. Will you rescue me?` },
      { id: 'bocabajo', title: 'Upside down', how: 'Leave them in the same spot, but flipped over.', joke: 'Two seconds of work. And they sell it like a circus act.', suggestion: `Look, {child}! Today I learned to do a handstand. I've been like this all night. I think I'm seeing everything upside down.` },
      { id: 'desayuno', title: 'Waiting at breakfast', how: 'Sit them next to their cup or bowl, with a spoon.', joke: "You do it while you make the coffee. Nobody will know it was 7:58.", suggestion: `Good morning, {child}! I saved your seat at breakfast. I've already eaten: three crumbs and one drop of milk.` },
      { id: 'zapato', title: 'Inside a shoe', how: 'Tuck them into one of their slippers or shoes.', joke: "They'll find them when they put their shoes on. Guaranteed surprise and zero effort.", suggestion: `Surprise, {child}! I hid in your shoe. It smells like adventure. Well… and a little like feet.` },
      { id: 'ventana', title: 'Waiting for snow', how: 'Put them on the window, looking out.', joke: "Poetic, simple and good for any day. It doesn't even have to snow.", suggestion: `I spent all night looking out the window, {child}, to see if it would snow. Do you think it will snow this Christmas?` },
      { id: 'capa', title: 'Super Elf', how: 'Tie a napkin or a scrap of cloth around their neck, like a cape.', joke: 'With a cape, any day turns into a superhero movie.', suggestion: `Ta-da! I'm Super Elf, {child}. My superpowers: mischief and eating cookies at the speed of light.` },
      { id: 'escondite', title: 'The easiest hiding spot ever', how: `Don't move them and leave a note: "I didn't hide today. Did you find me anyway?"`, joke: "The perfect trap: it's so obvious nobody looks there.", suggestion: `I tricked you, {child}! Today I stayed in the same spot and I bet you searched the whole house. Hee, hee, hee.` },
      { id: 'nota', title: 'Just a note', how: 'Write on a piece of paper "Back soon. Signed: {elf}" and leave it where they were.', joke: 'For the panic morning: even elves have errands.', suggestion: `This morning I had to rush to the North Pole for more glitter, {child}. I'll be back tonight with a big prank!` },
      { id: 'selfie', title: 'Photo with their child', how: "Take a picture of the elf next to the child's photo (or a drawing of theirs) and send it in the chat.", joke: 'With Línea Mágica you barely touch a thing: the elf writes and sends the photo while you have breakfast.', suggestion: `Look, {child}: last night I took a photo with you. Don't we look great? I'm keeping it as a souvenir.` },
    ],
    days: [
      { day: 1, title: 'An elf has landed (and brought a passport)', idea: 'Sit them next to a tiny suitcase and their North Pole passport.', steps: ['Make a suitcase from a little box and a piece of tape.', 'Draw a passport on paper: photo of the elf, name and "Destination: [name]\'s house".', 'Leave it all where your child has breakfast.'], need: 'A little box, paper and a pen', minutes: 5, mess: 1, why: 'First impressions: an elf with proper papers is much more believable than one without.', suggestion: `Hello, {child}! Last night I landed from the North Pole and got through customs with my passport. My name is {elf}, I love mischief and every morning I'll be somewhere different. Will you look for me?` },
      { day: 2, title: 'Zip line across the living room', idea: 'Hanging from a string stretched between two chairs, as if flying across the room.', steps: ['Tie string or yarn between two chairs (or from a door handle to a chair), tight and low.', 'Hang the elf with a clothes peg or a small hanger.', 'Put their arms up: it looks like they\'re going full speed.'], need: 'String or yarn and a peg', minutes: 5, mess: 1, why: 'The all-time classic: it looks like they flew through your home and you only used a piece of string.', suggestion: `Wheee! I zip-lined across the living room, {child}! I was going so fast I almost ate the lamp. Will you time me tomorrow?` },
      { day: 3, title: 'Marshmallow spa', idea: 'In a bowl full of marshmallows, with a paper towel on their head.', steps: ['Fill a bowl or mug with marshmallows (or cotton balls).', 'Pop the elf in up to the waist.', 'Roll a napkin around their head, like a spa towel.'], need: 'A bowl and marshmallows', minutes: 3, mess: 1, why: 'No elf has ever had a day so hard they didn\'t deserve a marshmallow hot tub.', suggestion: `Ahhh… Last night I had a marshmallow bath, {child}. It's the softest spa in the world. I may have eaten two. Or seven.` },
      { day: 4, title: 'Gone fishing… in the toilet', idea: 'Sitting on the toilet with a fishing rod and fish-shaped crackers in the water.', steps: ['Make a rod from a long toothpick or pencil and a piece of string.', 'Drop some fish-shaped crackers in the water (or paper fish).', 'Sit the elf on the edge with the rod. If the toilet is too much, the sink works.'], need: 'A pencil, string and fish crackers', minutes: 5, mess: 1, why: 'The perfect mix of yuck and laughter. The internet has thousands of photos and all show the same face when a child finds it.', suggestion: `I caught seven fish in your lake, {child}! Although the lake had a very strange shape and a button to pull a chain… What's this place called?` },
      { day: 5, title: 'Mission Impossible in the hallway', idea: 'Trapped in the middle of a red-yarn laser maze across the hallway.', steps: ['Stretch red yarn (or streamers) in a zigzag from side to side of the hallway with masking tape.', 'Leave the elf "trapped" in the middle.', 'In the morning, your child has to cross the hallway without touching the lasers.'], need: 'Red yarn or streamers and masking tape', minutes: 10, mess: 2, why: "Your child will cross the hallway like a spy. Twenty minutes of play and the most shared video in the family group chat.", suggestion: `Help, {child}! I wanted to steal a cookie and set off the security lasers. Can you cross without touching any and rescue me?` },
      { day: 6, title: 'Snowball fight with the stuffed toys', idea: 'A paper snowball battle between the elf and the stuffed toys, with cushion trenches.', steps: ['Make balls from crumpled white paper (or white socks rolled into a ball).', 'Build two trenches with cushions and split the stuffed toys into two teams.', 'Put the elf on top of a trench with a ball in his hand.'], need: 'White paper and cushions', minutes: 10, mess: 2, why: "It's a favorite on idea lists: the mess looks huge, but it's only paper.", suggestion: `There was a snowball fight last night, {child}! Your stuffed toys throw terribly, but the teddy has scary good aim. Which team are you on?` },
      { day: 7, title: 'Mustaches for the whole family', idea: 'Has drawn mustaches and glasses on the glass of the family photos.', steps: ['Use a whiteboard marker, which wipes off with a tissue.', 'Draw mustaches, glasses or eyebrows on the glass of the frames, never on the photo.', 'Leave the elf beside them with the marker in his hand.'], need: 'A whiteboard marker', minutes: 5, mess: 1, why: "Contemporary art. And Grandpa with a curly mustache has never looked so good.", suggestion: `I've improved your photos a little, {child}. Everyone looks better with a mustache, don't they? Well, maybe not your aunt. It wipes off, I promise!` },
      { day: 8, title: 'The fridge has eyes', idea: 'Googly eyes stuck on the eggs, yogurts and fruit in the fridge.', steps: ['Stick googly eyes (or stickers with drawn eyes) on eggs, yogurts, tomatoes…', 'Put the elf inside, waving among the food.', 'If there are children under three, use big stickers with drawn eyes instead.'], need: 'Googly eyes or stickers', minutes: 5, mess: 1, why: 'Opening the fridge and having fourteen yogurts stare at you. Breakfast with an audience.', suggestion: `I felt lonely in the fridge, {child}, so I gave everyone eyes. The yogurts are very nice. The broccoli is a bit serious.` },
      { day: 9, title: 'Snow angel on the counter', idea: 'Lying in a layer of flour or sugar on the counter, making a snow angel.', steps: ['Sprinkle a thin layer of flour or sugar on a tray.', "Lay the elf down and move his arms and legs to leave the silhouette.", 'Leave him beside it, "shaking off" the flour.'], need: 'Flour or sugar and a tray', minutes: 3, mess: 2, why: 'He missed the snow of the North Pole. We all understand.', suggestion: `I missed the snow, {child}, so I made an angel in the flour. I'm white up to my ears. Achoo!` },
      { day: 10, title: 'The tree wakes up snowy… with toilet paper', idea: 'Has decorated the Christmas tree with toilet paper, like snow.', steps: ['Wrap toilet paper around the tree, not too tight.', 'Leave the roll almost used up at the foot of the tree.', 'The elf hangs from a branch with a bit of paper in his hand.'], need: 'A roll of toilet paper', minutes: 5, mess: 2, why: 'The king of pranks: huge effect and it tidies up in two minutes.', suggestion: `Your tree was cold, {child}! I gave it a paper scarf. Now it looks like it snowed in the living room. Isn't it prettier?` },
      { day: 11, title: 'Teddy kidnapping (with ransom)', idea: 'Has "kidnapped" the favorite stuffed toy and left a very strange ransom note.', steps: ['Put the favorite stuffed toy in a box or behind a tape "jail".', 'Write a ransom note in colorful letters: "I will return [toy] in exchange for 3 hugs and a drawing."', 'The elf sits on top of the box looking villainous.'], need: 'A box, tape and paper', minutes: 5, mess: 1, why: "It's the sweetest kidnapping in history: the ransom is paid in hugs.", suggestion: `I've got your toy, {child}. It's fine: I gave it cookies and told it jokes. I'll give it back for three hugs and a drawing. Deal?` },
      { day: 12, title: 'Bedroom door wrapped like a present', idea: "Their bedroom door covered in wrapping paper: to get out, they have to break through it.", steps: ['While they sleep, tape wrapping paper (or roll paper) over the outside of their door frame with masking tape.', 'Put up a sign: "Break through to get out!"', 'The elf sits in the hallway waiting.'], need: 'Wrapping paper and masking tape', minutes: 10, mess: 2, why: 'The only morning of the year your child gets out of bed on the first try. Film it.', suggestion: `Good morning, {child}! I wrapped you up like a present. To get out you have to burst through the paper like a superhero. I'll be waiting on the other side!` },
      { day: 13, title: 'Green elf milk', idea: 'A few drops of green food coloring in the breakfast milk.', steps: ['Add two or three drops of green food coloring to the milk carton and shake it.', 'Leave the elf next to the carton with a green dot drawn on his hand.', 'That\'s it: the effect comes from your child\'s face when they pour it.'], need: 'Green food coloring', minutes: 2, mess: 1, why: 'Same breakfast, zero effort, maximum effect. The favorite of anyone short on time.', suggestion: `At the North Pole the milk is green, {child}, and I wanted you to try it. It gives you strength for mischief. Watch out for the green mustache!` },
      { day: 14, title: 'Sticky-note attack', idea: "The window or their bedroom door covered in sticky notes forming a picture or a message.", steps: ['Stick notes on the window to make a tree, a smiley face or the word HELLO.', 'Write a couple of short messages on some of them.', "Leave the elf stuck to one, as if it were the last one he needed."], need: 'A pad of sticky notes', minutes: 10, mess: 1, why: 'Looks spectacular in a photo and with not a single bit of damage. Street art, elf edition.', suggestion: `I decorated your window, {child}. It was very hard work: I almost got stuck to a note forever. What does the picture say?` },
      { day: 15, title: 'Hallway Grand Prix', idea: 'A race track made with tape on the floor and toy cars at the start.', steps: ['Make a road with masking tape on the floor: bends, a start and a finish line.', 'Line the toy cars up on the starting grid.', 'The elf is the driver of the front car, with a bottle cap as a helmet.'], need: 'Masking tape and toy cars', minutes: 10, mess: 1, why: 'Ideal for a weekend: the track lasts for days and the game plays itself.', suggestion: `Welcome to the Hallway Grand Prix, {child}! I've already set the fastest lap. Do you dare to beat me? Vroom!` },
      { day: 16, title: 'The elf gets fit (with donuts)', idea: 'Lifting weights made of two donuts on a stick.', steps: ['Put a donut on each end of a stick or a straw.', 'Place the elf lifting it, with a headband.', 'Add a "water bottle" (a bottle cap) and a napkin towel.'], need: 'Two donuts and a stick', minutes: 3, mess: 1, why: 'A balanced Christmas diet: a weight in each hand.', suggestion: `One, two, one, two! I'm training for present delivery, {child}. Donut weights are the best: when you get tired, you eat them.` },
      { day: 17, title: 'A message on the mirror', idea: 'A message written on the bathroom mirror, with the elf beside it.', steps: ['Write on the mirror with a whiteboard marker or a bar of soap: "Hello, [name]!" or "Brush your teeth".', 'Add a simple drawing: a hat, a star.', 'The elf sits on the sink with the "pen" in his hand.'], need: 'A whiteboard marker or soap', minutes: 3, mess: 1, why: 'Direct messages, in the one place nobody can ignore them.', suggestion: `I left you a message on the mirror, {child}. It's my first time writing backwards and it was really hard. Can you read it?` },
      { day: 18, title: 'Parachute landing', idea: 'Coming down from the curtain rod on a napkin parachute.', steps: ['Tie four threads to the corners of a napkin and attach them to the elf.', 'Hang him from the curtain rod or a high shelf, with the parachute open.', 'Avoid lamps: pick a spot that doesn\'t get hot.'], need: 'A napkin and thread', minutes: 5, mess: 1, why: 'It looks like he jumped from the ceiling, and in photos it looks like an action movie.', suggestion: `Geronimo! I jumped in a parachute from the very top of your house, {child}. I haven't quite mastered landing yet. Can you help me down?` },
      { day: 19, title: 'Turned the house upside down', idea: 'Crooked pictures, cushions the wrong way round and the elf hanging upside down.', steps: ['Turn the photos and pictures that can be moved, and flip the cushions.', 'Turn something light upside down: the bread basket, a stuffed toy.', 'Hang the elf upside down from a hanger or a cupboard knob.'], need: "Nothing: just what's at home", minutes: 10, mess: 2, why: "It takes your child a good while to find all the changes. It's a house-sized spot-the-difference game.", suggestion: `I woke up upside down today and thought: what if the whole house was too? Now everything's topsy-turvy, {child}! How many things can you find?` },
      { day: 20, title: 'Rock concert with the stuffed toys', idea: 'The elf as a rock star, with the stuffed toys as the audience.', steps: ['Put the elf on a box (the stage) with a guitar: a fork, a comb or a spoon.', 'Line up the stuffed toys in front, looking at him.', 'Add a paper "ticket" for your child: "{elf} in concert. Row 1".'], need: 'A box, a fork and stuffed toys', minutes: 5, mess: 1, why: "Rock-star approved: your child will want an autograph before breakfast.", suggestion: `Thank you, thank you! Last night I played my first concert, {child}, and your stuffed toys were screaming like crazy. I left you a ticket for the next one. Front row!` },
      { day: 21, title: 'Trail of snowy footprints', idea: 'Tiny flour footprints from the window to the tree, as if he came in at night.', steps: ['Dip a fingertip in flour and stamp footprints: two dabs together for each step.', 'Make the trail from the window (or the front door) to where you leave the elf.', 'Finish with a bigger smudge where he "slipped".'], need: 'Flour', minutes: 5, mess: 2, why: 'Detectives in pajamas: your child will follow the trail until they find him.', suggestion: `It was snowing outside last night and I came in with snowy feet, {child}. I left footprints everywhere. Follow them and find out where I'm hiding!` },
      { day: 22, title: 'Movie night with the stuffed toys', idea: 'Watching a "film" with popcorn and the stuffed toys in a row, like at the cinema.', steps: ['Line up the stuffed toys in front of the TV (off) or a drawing acting as the screen.', 'Put a small bowl of popcorn and the elf in the front row.', 'If you like, a drawn cinema ticket for your child.'], need: 'Popcorn and stuffed toys', minutes: 5, mess: 1, why: "Classic Friday-night plan, elf edition. And it sets up the day's activity.", suggestion: `We had movie night last night, {child}. Your bear cried at the sad part and the bunny ate all the popcorn. Shall we do another one tonight, with you?` },
      { day: 23, title: 'Wrapped himself up', idea: 'Wrapped in gift paper with a bow and a note: "Do not open until… now".', steps: ['Wrap the elf in wrapping paper, leaving his head out.', 'Add a bow and a label: "For [name], from {elf}".', 'Leave him under the tree, among the presents.'], need: 'Wrapping paper and a bow', minutes: 5, mess: 1, why: "He's been helping to wrap presents for so many days that he ended up wrapping himself. It happens to everyone.", suggestion: `I was helping wrap presents, {child}, and… I think I wrapped myself! Will you help me out? But don't pull the bow, it tickles.` },
      { day: 24, title: 'Goodbye with a suitcase', idea: 'Sitting next to his suitcase with a goodbye note and a little surprise.', steps: ["Bring out the suitcase from day one again.", 'Write a goodbye note and leave a chocolate, a drawing or a photo of all his pranks.', "Make it clear: he'll be back next year."], need: "Day one's suitcase and paper", minutes: 5, mess: 1, why: 'The ending that makes parents cry more than children. Keep tissues handy.', suggestion: `Merry Christmas Eve, {child}! Tonight I'm flying back to the North Pole to help with the presents. I had a wonderful time with you. I've left you a surprise. See you next year!` },
    ],
  },
};

const TOOTH_FAIRY: EnProfile = {
  name: 'The Tooth Fairy',
  shortName: 'the Tooth Fairy',
  audience: 'the Tooth Fairy',
  deName: 'from the Tooth Fairy',
  tagline: 'Collects teeth and leaves a little surprise',
  busyAck: "Tinkle, tinkle! I got your message, {child}. I'm fluttering from house to house collecting teeth right now, but I'll write back as soon as I can.",
  placeLabel: 'Fairyland',
  selfIntro: "I'm the Tooth Fairy",
  introEmoji: '🧚',
  avatarTap: 'Tinkle, tinkle!',
  intro: {
    connecting: 'Looking for Fairyland…',
    ready: 'The line to Fairyland is open',
    button: "Open the Tooth Fairy's message",
  },
  typingQuips: ['is shaking the fairy dust off her wings…', 'is writing with a tiny star-feather pen…', 'is putting on her sparkly little glasses…'],
  plans: [
    {
      id: 'noche',
      label: 'Tonight',
      date: 'hoy',
      items: [
        { time: '21:30', text: `Tinkle, tinkle! I'm leaving Fairyland with my little bag of coins, {child}. Once you're asleep, I'll come and find your tooth.` },
        { time: '23:00', text: `I'm landing on your street now, {child}. Fall asleep soon, because fairies feel shy about coming in when someone's awake.` },
      ],
    },
    {
      id: 'manana',
      label: 'Tomorrow morning',
      date: 'manana',
      items: [
        { time: '08:00', surprise: true, text: `Good morning, {child}! Last night I stopped by your house and found your tooth. Look under your pillow, because I left you a surprise. Tinkle, tinkle!` },
        { time: '10:30', text: `Did you find my little present, {child}? I'm using your tooth to build a brand new sparkling star for the night sky. Thank you!` },
      ],
    },
  ],
  photoReplies: [
    `What a great tooth, {child}! It's the shiniest one I've seen all week.`,
    `What a lovely picture, {child}! My fairy friends and I smiled so much. Tinkle, tinkle!`,
    `Thank you for showing me, {child}. With a tooth like that, my castle will look beautiful.`,
  ],
  moments: [
    {
      id: 'primero',
      label: 'First hello',
      tip: 'Send it as soon as your child opens the link, ideally right after the tooth comes out.',
      replies: [
        `Tinkle, tinkle! {child}? A little star told me you lost a tooth! My wings are fluttering with excitement.`,
        `I'm in Fairyland with my sparkly glasses and my little bag of coins, getting everything ready. Will you tell me how it happened, {child}?`,
        `Congratulations, {child}! A tooth that comes out means a child who is growing up. I'm so proud of you!`,
      ],
    },
    {
      id: 'diente',
      label: 'Lost a tooth',
      replies: [
        `Put your tooth in a little box or a cup and slide it under your pillow, {child}. I'll come and find it tonight.`,
        `Did you rinse it well, {child}? I like my teeth clean and shiny for my castle.`,
        `Fairies are very quiet. You won't even hear me when I come for it. Tinkle, tinkle!`,
      ],
    },
    {
      id: 'dientes',
      label: 'Brushing teeth',
      replies: [
        `Do you brush your teeth every night, {child}? Fairies love healthy, sparkly smiles.`,
        `A fairy trick: brush for two whole minutes, about as long as one little song, and your smile will shine.`,
        `Tell me, {child}: what's your favorite toothpaste flavor? Mine is mint. Well, I think so. Tinkle, tinkle!`,
      ],
    },
    {
      id: 'noche',
      label: 'That night',
      replies: [
        `I'm stopping by your house tonight, {child}. Put your tooth under your pillow and go to sleep nice and early.`,
        `I'm on my way, {child}. I'm flying over the rooftops with my little bag of coins. How exciting!`,
      ],
    },
    {
      id: 'manana',
      label: 'The next morning',
      tip: 'Use surprise mode for the morning message and film their face when they look under the pillow.',
      replies: [
        `Good morning, {child}! I stopped by your house last night. Look under your pillow, because I left you something. Tinkle, tinkle!`,
        `Did you find my little present, {child}? Thank you for your tooth. I'm using it to build a sparkling castle.`,
        `Until next time, {child}. May your next tooth grow in strong and beautiful!`,
      ],
    },
    {
      id: 'charla',
      label: 'Chat',
      replies: [
        `Tinkle, tinkle! Hello, {child}. It smells like flowers and cookies here in Fairyland. What about at your house?`,
        `A little bird told me you're very brave, {child}. I'm sure your next tooth will come out just fine.`,
        `I collected so many teeth today! My castle already has three towers, {child}.`,
      ],
    },
  ],
};

/** Textos en inglés por personaje (solo los que se ofrecen en inglés). */
export const EN_PROFILES: Partial<Record<CharacterId, EnProfile>> = {
  papa_noel: SANTA,
  duende_chispa: ELF,
  tooth_fairy: TOOTH_FAIRY,
};
