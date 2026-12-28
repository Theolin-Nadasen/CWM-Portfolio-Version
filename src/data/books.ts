export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  series?: string;
  seriesNumber?: number;
  genre: string;
  tags: string[];
  blurb: string;
  cover: string;
  link: string;
  featured?: boolean;
}

const koboSearch = (query: string) =>
  `https://www.kobo.com/za/en/search?query=${encodeURIComponent(query)}`;

export const KOBO_AUTHOR_URL = koboSearch("Theolin Nadasen");
export const AMAZON_AUTHOR_URL =
  "https://www.amazon.com/stores/Theolin-Nadasen/author/B0GPRHB484";
export const GOODREADS_AUTHOR_URL =
  "https://www.goodreads.com/author/show/54589616.Theolin_Nadasen";

export const amazonSearch = (query: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(query)}&i=digital-text`;

export const books: Book[] = [
  {
    id: "the-alchemist-and-the-villainess",
    title: "The Alchemist and the Villainess",
    subtitle: "An Isekai Creation Fantasy",
    series: "The Alchemist and the Villainess",
    seriesNumber: 1,
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Isekai", "Slow-burn romance"],
    blurb:
      "Kai dies on spilled boba and wakes in Aethelgard with Creation Magic — the power to make anything he fully understands. All he wants is a quiet kitchen and good food, but the Demon Queen keeps turning up for dinner.",
    cover: "/books/the-alchemist-and-the-villainess.jpg",
    link: koboSearch("The Alchemist and the Villainess Theolin Nadasen"),
    featured: true,
  },
  {
    id: "the-creator-and-the-queen",
    title: "The Creator and the Queen",
    series: "The Alchemist and the Villainess",
    seriesNumber: 2,
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Isekai", "Slow-burn romance"],
    blurb:
      "Kai has everything he ever wanted: a warm house, a thriving garden, and a Demon Queen who knocks now. Then a garden summons and a royal invitation pull the realm's laziest alchemist back into Aethelgard's politics.",
    cover: "/books/the-creator-and-the-queen.jpg",
    link: koboSearch("The Creator and the Queen Theolin Nadasen"),
  },
  {
    id: "the-alchemist-and-the-grand-wedding",
    title: "The Alchemist and the Grand Wedding",
    series: "The Alchemist and the Villainess",
    seriesNumber: 3,
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Adventure", "Slow-burn romance"],
    blurb:
      "The realm's laziest alchemist has been summoned to cater a wedding for three hundred guests. He would very much rather not — but you cannot refuse a great house without insulting it.",
    cover: "/books/the-alchemist-and-the-grand-wedding.jpg",
    link: koboSearch("The Alchemist and the Grand Wedding Theolin Nadasen"),
  },
  {
    id: "the-librarian-and-the-last-dragon",
    title: "The Librarian and the Last Dragon",
    subtitle: "A Cozy Isekai Romance",
    series: "The Librarian and the Last Dragon",
    seriesNumber: 1,
    genre: "Cozy Isekai Romance",
    tags: ["Cozy fantasy", "Bookish heroine", "Dragon romance"],
    blurb:
      "A librarian dies in a shelving accident and wakes with the power to pull any book she has ever read into reality. She just wanted a quiet life — then she meets the grumpy regular who turns out to be the last dragon.",
    cover: "/books/the-librarian-and-the-last-dragon.jpg",
    link: koboSearch("The Librarian and the Last Dragon Theolin Nadasen"),
    featured: true,
  },
  {
    id: "the-librarian-and-the-lost-age",
    title: "The Librarian and the Lost Age",
    subtitle: "A Cozy Isekai Romance",
    series: "The Librarian and the Last Dragon",
    seriesNumber: 2,
    genre: "Cozy Isekai Romance",
    tags: ["Cozy fantasy", "Found family", "Dragon romance"],
    blurb:
      "Three months after exposing the Council's darkest secrets, Elara is running the kingdom's most unusual café — a safe haven for magical creatures, misfits, and a grumpy dragon who now lives in her back room.",
    cover: "/books/the-librarian-and-the-lost-age.jpg",
    link: koboSearch("The Librarian and the Lost Age Theolin Nadasen"),
  },
  {
    id: "the-librarian-and-the-waking-dragon",
    title: "The Librarian and the Waking Dragon",
    subtitle: "A Cozy Isekai Romance",
    series: "The Librarian and the Last Dragon",
    seriesNumber: 3,
    genre: "Cozy Isekai Romance",
    tags: ["Cozy fantasy", "Found family", "Slow-burn romance"],
    blurb:
      "The sanctuary is thriving, the Council is suing for peace, and the dragon in Kael's tower is waking on her own. Elara just wanted to serve tea — now she is negotiating a truce with the mages who once hunted her dragon.",
    cover: "/books/the-librarian-and-the-waking-dragon.jpg",
    link: koboSearch("The Librarian and the Waking Dragon Theolin Nadasen"),
  },
  {
    id: "the-farmer-and-the-frost-maiden",
    title: "The Farmer and the Frost Maiden",
    subtitle: "An Isekai Farm Fantasy with Slow Burn Romance",
    series: "The Farmer and the Frost Maiden",
    seriesNumber: 1,
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Farming", "Slow-burn romance"],
    blurb:
      "A plant nerd with a god-tier farming power accidentally builds a sanctuary for a cursed noblewoman — and falls in love with her one sunflower at a time.",
    cover: "/books/the-farmer-and-the-frost-maiden.jpg",
    link: koboSearch("The Farmer and the Frost Maiden Theolin Nadasen"),
    featured: true,
  },
  {
    id: "the-greenhouse-in-winter",
    title: "The Greenhouse in Winter",
    subtitle: "A Cozy Isekai Farm Fantasy with Slow Burn Romance",
    series: "The Farmer and the Frost Maiden",
    seriesNumber: 2,
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Fae bargain", "Slow-burn romance"],
    blurb:
      "A farmer who grows impossible flowers must bargain with the immortal fae who cursed the woman he loves — before winter swallows them both. Ethan Park didn't ask for political intrigue; he asked for tomatoes.",
    cover: "/books/the-greenhouse-in-winter.jpg",
    link: koboSearch("The Greenhouse in Winter Theolin Nadasen"),
  },
  {
    id: "the-spring-that-follows",
    title: "The Spring That Follows",
    subtitle: "A Cozy Isekai Farm Fantasy with Slow Burn Romance",
    series: "The Farmer and the Frost Maiden",
    seriesNumber: 3,
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Farming", "Slow-burn romance"],
    blurb:
      "A farmer must spend everything he ever grew to break the curse on the woman he loves, and find out whether love can survive an ordinary spring.",
    cover: "/books/the-spring-that-follows.jpg",
    link: koboSearch("The Spring That Follows Theolin Nadasen"),
  },
  {
    id: "the-bone-witch-and-the-briar",
    title: "The Bone Witch and the Briar",
    series: "The Blackthorn Trilogy",
    seriesNumber: 1,
    genre: "Gothic Fantasy Romance",
    tags: ["Gothic fantasy", "Haunted house", "Slow-burn romance"],
    blurb:
      "Some houses are haunted. This one is in love. Vesper Crane is a bone witch who cultivates the dead into flowers — then a letter arrives from Blackthorn Keep: triple the rate, one season, one condition. Do not enter the central greenhouse.",
    cover: "/books/the-bone-witch-and-the-briar.jpg",
    link: koboSearch("The Bone Witch and the Briar Theolin Nadasen"),
    featured: true,
  },
  {
    id: "the-thorn-crown",
    title: "The Thorn Crown",
    series: "The Blackthorn Trilogy",
    seriesNumber: 2,
    genre: "Gothic Fantasy Romance",
    tags: ["Gothic fantasy", "Haunted house", "Slow-burn romance"],
    blurb:
      "He has been a garden for twenty years. He has a few seconds of hands. House Ashford hasn't attacked Blackthorn Keep again — it doesn't need to. Vesper is trapped inside with the man she loves, and the man she loves has no body.",
    cover: "/books/the-thorn-crown.jpg",
    link: koboSearch("The Thorn Crown Theolin Nadasen"),
  },
  {
    id: "the-baker-and-the-hollow-king",
    title: "The Baker and the Hollow King",
    series: "The Baker and the Hollow King",
    seriesNumber: 1,
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Baking", "Found family"],
    blurb:
      "Mira dies in a walk-in freezer and wakes in a kingdom whose king hasn't tasted anything in three hundred years. She can bake a memory into bread — and soon the whole kingdom is queueing around the block.",
    cover: "/books/the-baker-and-the-hollow-king.jpg",
    link: koboSearch("The Baker and the Hollow King Theolin Nadasen"),
    featured: true,
  },
  {
    id: "the-herbalist-and-the-wolf-king",
    title: "The Herbalist and the Wolf King",
    subtitle: "A Cozy Isekai Fantasy Novel",
    genre: "Cozy Isekai Fantasy",
    tags: ["Cozy fantasy", "Apothecary", "Grumpy sunshine"],
    blurb:
      "Maya was a wellness coach who died of burnout. Reborn with the 'weakest' class — Herbalist — she opens a cozy apothecary in Thornhollow, hoping for a quiet life of tea blends and tinctures. Then the Wolf King walks in.",
    cover: "/books/the-herbalist-and-the-wolf-king.jpg",
    link: koboSearch("The Herbalist and the Wolf King Theolin Nadasen"),
    featured: true,
  },
  {
    id: "keep-the-cat",
    title: "Keep the Cat",
    series: "The Portland Anchors",
    seriesNumber: 1,
    genre: "Sports Romance",
    tags: ["Hockey romance", "Grumpy sunshine", "Found family"],
    blurb:
      "She stole the hockey team's lucky cat. Their grumpy captain has been ordered to get it back. The Portland Anchors are the worst team in professional hockey — except for Biscuit, a one-eyed stray who wandered in the night their winning streak began.",
    cover: "/books/keep-the-cat.jpg",
    link: koboSearch("Keep the Cat Theolin Nadasen"),
  },
  {
    id: "the-wayfarers-atlas",
    title: "The Wayfarer's Atlas",
    subtitle: "An Isekai Adventure Fantasy",
    genre: "Isekai Adventure Fantasy",
    tags: ["Isekai", "Adventure", "Found family"],
    blurb:
      "He walked the same roads for forty years. Then he died on one — and woke up in a world where the roads have been sealed for a century. Now a sixty-one-year-old postman has a second chance at a young body, a dying god, and a map to finish.",
    cover: "/books/the-wayfarers-atlas.jpg",
    link: koboSearch("The Wayfarer's Atlas Theolin Nadasen"),
    featured: true,
  },
  {
    id: "the-witch-and-the-ward",
    title: "The Witch and the Ward",
    genre: "Cozy Fantasy",
    tags: ["Cozy fantasy", "Found family", "Unlikely hero"],
    blurb:
      "She was supposed to save the world. She couldn't even light a candle. Eight years after her magic never arrived, Wren Ashford buys a crumbling manor on the edge of a haunted wood and fills it with the magical world's unwanted.",
    cover: "/books/the-witch-and-the-ward.jpg",
    link: koboSearch("The Witch and the Ward Theolin Nadasen"),
  },
  {
    id: "the-tale-of-hat",
    title: "The Tale of Hat",
    subtitle: "A Comfy Adventure",
    genre: "Cozy Fantasy",
    tags: ["Cozy fantasy", "Goblin gardener", "Companion story"],
    blurb:
      "When the Creator leaves for two days, his silent goblin gardener Hat receives three instructions: watch the garden, feed the chicken, and don't let anyone in. Hat has never failed a mission — and he is deeply protective of his vegetable kingdom.",
    cover: "/books/the-tale-of-hat.jpg",
    link: koboSearch("The Tale of Hat Theolin Nadasen"),
  },
];

export const featuredBooks = books.filter((book) => book.featured);

export const bookSeries = [
  {
    name: "The Alchemist and the Villainess",
    description: "Cozy isekai creation fantasy with slow-burn romance.",
    books: books.filter((b) => b.series === "The Alchemist and the Villainess"),
  },
  {
    name: "The Librarian and the Last Dragon",
    description: "A cozy isekai romance about books, dragons and found family.",
    books: books.filter((b) => b.series === "The Librarian and the Last Dragon"),
  },
  {
    name: "The Farmer and the Frost Maiden",
    description: "Cozy isekai farm fantasy with a slow-burn romance.",
    books: books.filter((b) => b.series === "The Farmer and the Frost Maiden"),
  },
  {
    name: "The Blackthorn Trilogy",
    description: "Gothic fantasy romance about a bone witch and a haunted estate.",
    books: books.filter((b) => b.series === "The Blackthorn Trilogy"),
  },
];

const seriesBookIds = new Set(bookSeries.flatMap((series) => series.books.map((b) => b.id)));

export const standaloneBooks = books.filter((book) => !seriesBookIds.has(book.id));
