export interface Memory {
  src: string;
  alt: string;
  chapter: string;
  title: string;
  story: string;
  /** width / height of the frame the photo is shown in */
  ratio: number;
  /** CSS object-position, used to keep faces in frame */
  focus?: string;
}

export interface Chapter {
  id: string;
  numeral: string;
  title: string;
  blurb: string;
  memories: Memory[];
}

export const NAMES = {
  recipient: "Mihir",
  sender: "Darshana",
};

export const HERO = {
  kicker: "A birthday surprise from your Darshana",
  // gujarati: "જન્મદિવસની હાર્દિક શુભેચ્છાઓ",
  subtitle:
    "Today the world celebrates the day you were born, and I celebrate it most of all, because that day gave me you. Scroll slowly. Every bit of this is for you.",
  photo: {
    src: "/memories/sea-smile.jpg",
    alt: "Mihir smiling by the sea in a navy sweatshirt and sunglasses.",
  },
};

export const CHAPTERS: Chapter[] = [
  {
    id: "beginning",
    numeral: "I",
    title: "Where it all began",
    blurb: "Long before I knew your name, you were already becoming the man I'd love.",
    memories: [
      {
        src: "/memories/baby-geese.jpg",
        alt: "Baby Mihir sitting on the grass with white geese behind a fence.",
        chapter: "Little Mihir",
        title: "The boy with the biggest eyes",
        story:
          "Look at those eyes, so curious and so serious. Somewhere out there, the girl who would one day marry him hadn't even been introduced yet.",
        ratio: 3 / 4,
        focus: "50% 55%",
      },
      {
        src: "/memories/tricycle.jpg",
        alt: "Little Mihir grinning on a red tricycle next to an old television.",
        chapter: "Little Mihir",
        title: "Pure joy on three wheels",
        story:
          "Feet up and grin wide open. Nobody had told this boy yet that the world could feel heavy. Today I want to give you that light feeling back.",
        ratio: 4 / 3,
      },
      {
        src: "/memories/boy-and-tiger.jpg",
        alt: "Young Mihir posing confidently beside a large toy tiger on a wall.",
        chapter: "Little Mihir",
        title: "A tiger by his side",
        story:
          "A tiger twice his size and not a flicker of fear. Some people grow into their courage. You simply arrived with yours.",
        ratio: 3 / 4,
        focus: "50% 40%",
      },
    ],
  },
  {
    id: "grown-up",
    numeral: "II",
    title: "All grown up",
    blurb: "The same sparkle, just a lot more handsome.",
    memories: [
      {
        src: "/memories/sea-smile.jpg",
        alt: "Mihir smiling at the camera with the sea behind him.",
        chapter: "Mihir by the sea",
        title: "That smile, now with a beard",
        story:
          "One smile and the whole noisy world goes quiet. It is the one thing that has never once failed to work on me.",
        ratio: 3 / 4,
        focus: "50% 45%",
      },
      {
        src: "/memories/horizon.jpg",
        alt: "Mihir looking out towards the horizon with a boat in the distance.",
        chapter: "Mihir by the sea",
        title: "Lost in the horizon",
        story:
          "I'd give anything to know what you're thinking in this moment. Whatever it is, I hope this year it all comes true.",
        ratio: 3 / 4,
        focus: "50% 45%",
      },
    ],
  },
  {
    id: "engagement",
    numeral: "III",
    title: "The day we said yes",
    blurb: "Blue and gold, henna and nervous smiles: the day \"you and me\" became official.",
    memories: [
      {
        src: "/memories/engagement-portrait.jpg",
        alt: "Mihir in a blue embroidered jacket and Darshana in a sparkling silver outfit, smiling at each other in a garden.",
        chapter: "Engagement",
        title: "A look that said yes",
        story:
          "A garden, two shy smiles and one quiet thought in my head: this is the man I'm going to marry.",
        ratio: 3 / 2,
        focus: "50% 30%",
      },
      {
        src: "/memories/engagement-ring.jpg",
        alt: "Close-up of Mihir slipping a ring onto Darshana's henna-covered finger.",
        chapter: "Engagement",
        title: "The ring",
        story:
          "One tiny ring and suddenly \"someday\" turned into \"soon\". I still glance at it during the day and smile like it's brand new.",
        ratio: 3 / 2,
        focus: "50% 50%",
      },
    ],
  },
  {
    id: "us",
    numeral: "IV",
    title: "Our days in between",
    blurb: "Every evening between the engagement and the wedding is a memory I'm saving.",
    memories: [
      {
        src: "/memories/golden-dance.jpg",
        alt: "Mihir and Darshana holding hands and smiling at each other in a garden at sunset.",
        chapter: "Us",
        title: "Dancing in the golden hour",
        story:
          "No music, no audience. Just a sunset that seemed to slow down so we could have a little longer.",
        ratio: 3 / 4,
        focus: "50% 40%",
      },
      {
        src: "/memories/cheek-to-cheek.jpg",
        alt: "A close selfie of Darshana and Mihir cheek to cheek, smiling.",
        chapter: "Us",
        title: "Cheek to cheek",
        story:
          "You always lean in a little closer just as the camera clicks. Please never stop doing that.",
        ratio: 9 / 16,
        focus: "50% 25%",
      },
      {
        src: "/memories/sunset-hug.jpg",
        alt: "Mihir and Darshana from behind, arms around each other, watching the sunset on the beach.",
        chapter: "Us",
        title: "One sky, two hearts",
        story:
          "If peace had a picture, this is the one I'd show people. No words were needed.",
        ratio: 3 / 4,
        focus: "50% 55%",
      },
    ],
  },
  {
    id: "family",
    numeral: "V",
    title: "The people behind us",
    blurb: "Behind every happy couple stand the people who prayed for them first.",
    memories: [
      {
        src: "/memories/family-beach-mihir.jpg",
        alt: "Mihir standing with his family on the beach at dusk.",
        chapter: "Family",
        title: "Where you come from",
        story:
          "The people who raised the boy I love. Every good thing in you carries a little bit of them.",
        ratio: 4 / 3,
        focus: "50% 40%",
      },
      {
        src: "/memories/family-beach-both.jpg",
        alt: "Darshana and Mihir standing with Darshana's family on a black-sand beach.",
        chapter: "Family",
        title: "Two families, one smile",
        story:
          "Standing with mine, you look like you have always belonged. Barefoot, easy, and completely one of us.",
        ratio: 3 / 4,
        focus: "50% 65%",
      },
      {
        src: "/memories/family-night-wide.jpg",
        alt: "Both families together with Darshana and Mihir in front of a brightly lit hotel on a Diwali night.",
        chapter: "Family",
        title: "A night full of lights",
        story:
          "Diwali lights all around us, but the brightest thing in the frame was everyone standing together.",
        ratio: 4 / 3,
        focus: "50% 55%",
      },
    ],
  },
];

export const FINALE = {
  src: "/memories/md-heart-sand.jpg",
  alt: "The letters M and D inside a heart drawn in the sand beside a wave.",
  title: "Mihir + Darshana",
  story:
    "My birthday wish for you, written in the sand: from now until forever. The waves may take the letters, never the promise.",
};

export const REASONS = [
  {
    icon: "Heart",
    title: "Your gentleness",
    text: "The way you treat the people you love, and how quickly you made me one of them.",
  },
  {
    icon: "Sun",
    title: "Your calm",
    text: "Whatever the chaos, you stay steady. You taught me what feeling safe means.",
  },
  {
    icon: "Smile",
    title: "Your laugh",
    text: "You make me laugh at the strangest moments, and it's my favourite sound.",
  },
  {
    icon: "Sparkles",
    title: "Your dreams",
    text: "You work so hard for them. I want a front-row seat when they come true.",
  },
  {
    icon: "Compass",
    title: "Our future",
    text: "You made \"what will our life look like?\" my favourite thing to wonder about.",
  },
  {
    icon: "Gift",
    title: "Simply you",
    text: "If wishes came with names, yours is the one I'd have chosen.",
  },
] as const;

export const WISH = {
  title: "Make a wish, Mihir",
  lit: "Close your eyes, wish for something big, then blow out the candles. Mine is already made.",
  out: "Wish sent. Mine is already coming true, because I get to spend my life with you.",
};

export const LETTER = {
  salutation: "My dearest Mihir,",
  paragraphs: [
    "Happy birthday. I rewrote this letter more times than I'd like to admit, because every version felt too small. So I'll just talk to you the way I do when it's late and the world is quiet.",
    "Thank you. Not for the gifts or the plans, but for the little things you probably don't even notice: your patience when I'm being difficult, the way you really listen, how you make me feel I don't have to be perfect to be loved. You gave me a peace I didn't know I was allowed to have.",
    "There was a time I didn't know you, and now I can't picture a single day without your voice in it. The wedding is still ahead of us, but in my heart I already belong to you.",
    "So here is my promise, on your birthday. When you're tired, I'll be your rest. When you doubt yourself, I'll remind you who you are. When you win, I'll be the loudest one clapping, and when you fall, the first to sit down beside you. I will choose you on the easy days, and even more on the hard ones.",
    "I picture us years from now: a home of our own, chai on the balcony, photos like these spread across the floor, you teasing me about my habits. And I'm smiling in every one of those pictures, because you're in them.",
    "This year I wish you good health, a peaceful mind, success that makes you proud, and a heart that is always full. And if the universe has one wish to spare, I hope it's that you never forget how deeply and completely you are loved.",
  ],
  closing: "Yours today, tomorrow and on every birthday to come,",
  signature: "Darshana",
  ps: "P.S. Today I'm your fiancée. Soon I'll be your wife. And I'll still be saying all this when we're old and grey.",
};

export const FAMILY_WISHES = {
  kicker: "And one more thing",
  title: "Wishes from everyone who loves you",
  banner: {
    src: "/memories/family-night-portrait.jpg",
    alt: "Both families standing together with Darshana and Mihir in front of a colourful lit-up hotel at night.",
  },
  closing: "Happy Birthday, Mihir. With love, from all of us.",
  // NOTE: names and messages below are placeholders.
  // Replace `from`, `relation` and `text` with the family's real words.
  wishes: [
    {
      from: "Mummy",
      relation: "Mihir's family",
      text: "Happy birthday, my dear Mihir. You were my little boy once, and today you are a man who makes me proud every single day. May you always stay healthy, happy and smiling.",
    },
    {
      from: "Papa",
      relation: "Mihir's family",
      text: "Happy birthday, beta. Work hard, stay humble, and take good care of the family you are building. My blessings are with you, today and always.",
    },
    {
      from: "Bhai",
      relation: "Mihir's family",
      text: "Happy birthday, bhai! Thank you for always having my back. Treat is pending, and there are no excuses this time.",
    },
    {
      from: "Mummy & Papa",
      relation: "Darshana's family",
      text: "Happy birthday, Mihir. From the day you came into our lives, you have felt like our own. Stay happy always, and keep looking after our Darshana the way you do.",
    },
    {
      from: "Bhai",
      relation: "Darshana's family",
      text: "Happy birthday, jijaju! Welcome to the family, and thank you for keeping my sister smiling all the time.",
    },
  ],
};
