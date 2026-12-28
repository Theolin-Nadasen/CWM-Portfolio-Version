export const PLAY_DEVELOPER_URL =
  'https://play.google.com/store/apps/dev?id=5262648855293329760';

export interface BuildItem {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  status?: string;
}

export interface Storefront {
  name: string;
  description: string;
  href: string;
  label: string;
  stat?: string;
}

export const apifyActors: BuildItem[] = [
  {
    title: "Excel to JSON Converter",
    description:
      "Turns XLSX, XLS, CSV and TSV files into clean, typed JSON. Upload a file or paste a URL — rows come out with real numbers, ISO dates and tidy headers.",
    tags: ["Apify Actor", "Python", "Data tools"],
    href: "https://apify.com/accountable_neighbor_jpt/excel-to-json",
    linkLabel: "View on Apify",
  },
  {
    title: "Markdown & HTML to PDF Generator",
    description:
      "Renders polished PDFs from Markdown, HTML or a public URL with clean, report, invoice and ebook templates, clickable contents pages and page numbers.",
    tags: ["Apify Actor", "Playwright", "PDF"],
    href: "https://apify.com/accountable_neighbor_jpt/markdown-html-to-pdf",
    linkLabel: "View on Apify",
  },
  {
    title: "Apple Books & Audiobooks Niche Analyzer",
    description:
      "Keyword research for Apple Books: book-level data for ebooks and audiobooks plus scored niche summaries built from prices, ratings, author concentration and recency.",
    tags: ["Apify Actor", "Python", "Niche research"],
    href: "https://apify.com/accountable_neighbor_jpt/apple-books-niche-analyzer",
    linkLabel: "View on Apify",
  },
];

export const moreBuilds: BuildItem[] = [
  {
    title: "CwmEditor",
    description:
      "Agent-drivable video editor with a Node CLI, MCP server and ffmpeg renderer — cuts, captions, B-roll, gag overlays, zoom punches, beat detection and audio mixing.",
    tags: ["Open source", "Node CLI", "MCP", "ffmpeg"],
    href: "https://github.com/Theolin-Nadasen/cwm-editor",
    linkLabel: "View on GitHub",
    status: "Open source",
  },
  {
    title: "FlowLite",
    description:
      "Windows voice-dictation tool: hold a shortcut to talk, get cleaned-up text pasted straight into the focused app, plus a voice command mode for editing on the fly.",
    tags: ["Windows", "AI", "Speech-to-text"],
    status: "Personal tool",
  },
  {
    title: "Gemini Coder",
    description:
      "An AI wrapper extension for VS Code, listed on the VS Code Marketplace with licence keys sold through Gumroad. The product that proved people would pay for my tools.",
    tags: ["VS Code extension", "AI", "Gumroad"],
    status: "Past product",
  },
];

export const youtubeChannel = {
  name: 'Code With Me — CWM-Theo',
  handle: '@codewithme-theo',
  subscribers: '2.9k subscribers',
  description:
    'The main Code With Me channel: coding indie games, building software and creating digital assets — almost 3,000 subscribers strong.',
  href: 'https://youtube.com/@codewithme-theo',
};

export const storefronts: Storefront[] = [
  {
    name: "ChromaTone Media",
    description:
      "Streamer-audio brand: voice-alert packs, music packs and interactive Twitch/Kick widgets, sold on Gumroad with custom product pages.",
    href: "https://chromatonemedia.gumroad.com/",
    label: "Visit Gumroad store",
    stat: "24 products",
  },
  {
    name: "CwmTheo on Etsy",
    description:
      "Voice-alert packs and stream widgets for Twitch and Kick — trusted by streamers with 1.4k+ sales and a 4.5-star rating from 100+ reviews.",
    href: "https://www.etsy.com/shop/CwmTheo",
    label: "Visit Etsy shop",
    stat: "1.4k+ sales",
  },
];
