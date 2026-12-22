/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — this is the only file you need to edit
 *  to change what the site says. Everything else is layout.
 *
 *  Values marked `TODO` are placeholders from the mockup.
 *  Replace them one section at a time.
 * ─────────────────────────────────────────────────────────────
 */

import type { IconName } from '../components/Icon.astro';
import { CAREER_START } from '../lib/experience';

/**
 * One place for where I am. It shows up in the about table, the portrait
 * caption, the contact list and the structured data — four copies that used
 * to be edited by hand and could drift apart.
 */
const LOCATION = { city: 'Istanbul', country: 'Türkiye', countryCode: 'TR' } as const;
const LOCATION_LABEL = `${LOCATION.city}, ${LOCATION.country}`;

export interface NavItem {
  /** must match the section's DOM id */
  id: string;
  label: string;
  /** accent hue (0–360) the whole theme animates to on this section */
  hue: number;
}

export interface MetaItem {
  label: string;
  value: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Service {
  /** short glyph used as the icon — keep it 1–3 characters */
  icon: string;
  title: string;
  body: string;
}

export interface Project {
  /** shown above the title, e.g. "001 / SHORTS" */
  code: string;
  title: string;
  body: string;
  /** null when the work has no public URL — the card renders unlinked */
  href: string | null;
}

export interface LiveSite {
  name: string;
  /** hostname without the scheme — it is the address, not a link label */
  host: string;
  body: string;
  href: string;
  /** true marks the content as Persian, so a visitor knows before clicking */
  fa?: boolean;
}

export interface ContactLink {
  label: string;
  value: string;
  /** null renders the row without a link */
  href: string | null;
  icon: IconName;
}

export interface Social {
  title: string;
  href: string;
  icon: IconName;
}

export const site = {
  /* ─────────── identity / <head> ─────────── */
  meta: {
    name: 'Mohsen Serajian',
    /* Kept to one line in the rail. "Software Engineer" is the most common
       title on the internet; backend is what makes someone write to you —
       and the hero typewriter already cycles the broader ones. */
    role: 'Senior Backend Engineer',
    /* keep in step with `role` — it shows up in the tab, search results and
       every social card */
    title: 'Mohsen Serajian — Senior Backend Engineer',
    description:
      'Senior backend developer building Go services at the scale of millions of users — event-driven systems, real-time backends and high-throughput pipelines.',
    // sidebar logo: rendered as ~/handle
    handle: 'mohsen',
    /** canonical domain — keep in sync with `site` in astro.config.mjs */
    url: 'https://mohsenserajian.ir',
    /** points at the canonical one; nginx 301s it */
    aliasDomain: 'serajianmohsen.ir',
    /** shown next to the pulsing green dot in the sidebar */
    availability: 'available for work',
    location: LOCATION,
  },

  /* ─────────── analytics ─────────── */
  /* Cloudflare Web Analytics: cookieless, so no consent banner. Paste the
     token from Cloudflare → Analytics & Logs → Web Analytics → Add a site.
     null loads nothing. (If the domain is proxied through Cloudflare, the
     dashboard can also inject it with no token here at all.) */
  analytics: {
    cloudflareToken: null as string | null,
  },

  /* ─────────── navigation + per-section accent colour ─────────── */
  /* Hues deliberately avoid the 250–330 purple/pink arc. Neighbours in the
     scroll order are kept far apart so the shift between sections reads. */
  nav: [
    { id: 'home', label: 'HOME', hue: 186 },
    { id: 'about', label: 'ABOUT', hue: 212 },
    { id: 'skills', label: 'SKILLS', hue: 42 },
    { id: 'services', label: 'SERVICES', hue: 152 },
    { id: 'projects', label: 'PROJECTS', hue: 20 },
    { id: 'live', label: 'LIVE', hue: 238 },
    { id: 'contact', label: 'CONTACT', hue: 96 },
  ] satisfies NavItem[],

  /* ─────────── hero ─────────── */
  hero: {
    prompt: 'mohsen@serajian:~',
    /** the name, split into lines — the second line gets the gradient */
    lines: ['Mohsen', 'Serajian'],
    /**
     * Persian name under the latin one. Flies in from the right, tears once,
     * and is gone about two seconds later — the line it sat on stays
     * reserved so nothing below it moves.
     *
     * Split by word, never by character: Persian is a connected script and
     * per-letter spans would break the joining forms.
     */
    nameFa: 'محسن سراجیان',
    /* The first screen used to say a name and a job title and nothing else.
       This is the one line that says what the job actually is, and the
       button is the first thing on the page you can act on. */
    sub: 'I build the backend for products with millions of people on the other end — Go services, event-driven systems, and traffic that arrives all at once.',
    /** the secondary button next to it is `about.cv`, so there is one CV label */
    cta: { label: 'Get in touch', href: '#contact' },
    /** cycled by the typewriter inside fmt.Println() */
    roles: [
      "I'm a backend developer",
      "I'm a software engineer",
      "I'm a distributed systems engineer",
      "I'm a freelancer",
    ],
  },

  /* ─────────── the infinite marquee under the hero ─────────── */
  /* a highlight reel rather than a list of logos — numbers say more than
     names do, and these are all from shipped work */
  ticker: [
    'Golang',
    '3M+ users served',
    'Event-driven systems',
    '800k+ concurrent connections',
    'Domain-driven design',
    '100k+ uploads a day',
    'Kafka · Kubernetes',
    'Postgres · Redis · Scylla',
  ],

  /* ─────────── about ─────────── */
  about: {
    overline: '// 02 — information',
    heading: { lead: 'About', dim: 'me' },
    /* Each string is a paragraph. Wrap a phrase in <span class="hl">…</span>
       to brighten it. */
    /* Deliberately no employer names or dates — those live in the CV and go
       stale the day they change. What stays is the scale and the class of
       problem, which travel with me. */
    paragraphs: [
      'I build backend systems that a lot of people are on the other end of. Most of my work has been on <span class="hl">high-traffic consumer platforms</span> — video, live sports, real-time messaging — where the interesting problems only show up once you have millions of users and a spike nobody scheduled.',
      'In practice that has meant short-video pipelines taking <span class="hl">100k+ uploads a day</span>, gamification systems for <span class="hl">3M+ users</span> that have to hold the moment a match kicks off, real-time services that let a phone drive a TV across the room, and chat backends carrying <span class="hl">800k+ concurrent connections</span>. Before that, national-scale government platforms where "this cannot go down" was the entire requirement.',
      'Go is my primary language, usually next to Postgres, Redis, Kafka and Scylla. In my own projects I have been going deeper into <span class="hl">blockchain and smart contracts</span>. I care about domain boundaries that survive a rewrite, event-driven flows that degrade instead of collapsing, and systems dull enough to sleep through.',
    ],

    /**
     * Portrait next to the text. The image itself lives at
     * `src/assets/me.png` — overwrite that file to change it and Astro
     * re-optimises it (webp + responsive sizes) on the next build.
     * Set to null to drop the frame entirely.
     */
    photo: {
      alt: 'Mohsen Serajian',
      /** the little label in the corner of the frame */
      caption: LOCATION_LABEL,
    } as { alt: string; caption: string } | null,

    meta: [
      { label: 'Location', value: LOCATION_LABEL },
      { label: 'Working since', value: String(CAREER_START.year) },
      { label: 'Languages', value: 'Persian · English' },
      { label: 'Email', value: 'serajian.mohsen@gmail.com' },
    ] satisfies MetaItem[],

    /**
     * The CV lives at `public/Mohsen-Serajian-Resume.pdf`.
     * To publish a new version just overwrite that one file — the filename
     * is what the visitor downloads, so keep the name the same.
     * Set `cv` to null to hide the button entirely.
     */
    cv: { label: 'Download CV ↓', href: '/Mohsen-Serajian-Resume.pdf' } as {
      label: string;
      href: string;
    } | null,
  },

  /* ─────────── skills ─────────── */
  skills: {
    overline: '// 03 — abilities',
    heading: { lead: 'My', dim: 'skills' },
    /* {years} is filled from CAREER_START — at build time and again in the
       browser, so the number is never stale. */
    intro:
      '{years} years of shipping services other teams build on. No percentage bars — everything here has run in production, except what is marked as personal projects.',
    /* Grouped rather than ranked. Order inside a group is roughly how often
       I reach for it. */
    groups: [
      {
        label: 'Languages',
        items: ['Go', 'TypeScript', 'JavaScript', 'SQL'],
      },
      {
        label: 'Architecture',
        items: [
          'Domain-Driven Design',
          'Clean / Hexagonal',
          'Microservices',
          'Event-Driven Systems',
          'RESTful APIs',
          'WebSocket',
          'Real-time & low-latency',
          'High-traffic & spike handling',
        ],
      },
      {
        label: 'Data',
        items: ['PostgreSQL', 'Redis', 'ScyllaDB', 'Cassandra', 'MongoDB', 'MySQL'],
      },
      {
        label: 'Platform',
        items: ['Kafka', 'Docker', 'Kubernetes', 'Linux', 'Git', 'GitLab CI', 'GitHub Actions'],
      },
      {
        label: 'Observability',
        items: ['OpenTelemetry', 'Jaeger', 'Grafana'],
      },
      {
        label: 'Testing',
        items: ['Unit & integration tests', 'testify', 'Mocking', 'Benchmarks', 'pprof profiling'],
      },
      {
        label: 'Blockchain · personal projects',
        items: [
          'Solidity',
          'go-ethereum',
          'Ethereum / EVM',
          'Event indexers',
          'Node operations',
          'Wallet & key management',
          'TON',
          'Solana',
          'Cosmos',
        ],
      },
      {
        label: 'Leadership',
        items: ['Technical leadership', 'Mentoring', 'Code review'],
      },
    ] satisfies SkillGroup[],
  },

  /* ─────────── services ─────────── */
  /* Worded to read the same to a hiring manager and to a client: what I do,
     not what I will sell you. Six cards because the grid is three wide and
     six strong ones beat nine diluted. */
  services: {
    overline: '// 04 — capabilities',
    heading: { lead: 'What I', dim: 'do' },
    items: [
      {
        icon: '{ }',
        title: 'Backend & API Development',
        body: 'Go services behind REST and WebSocket APIs — built so other teams can integrate without booking a meeting, and so the next person to open the code can follow it.',
      },
      {
        icon: '◫',
        title: 'System Architecture',
        body: 'Domain boundaries, clean and hexagonal layering, and the call on what deserves its own service and which store it belongs in — Postgres, Redis, Scylla or Cassandra.',
      },
      {
        icon: '⇄',
        title: 'Event-Driven & Real-Time',
        body: 'Kafka-backed event flows and WebSocket transports for chat, live updates and device-to-device sync, with backpressure planned rather than discovered.',
      },
      {
        icon: '⌁',
        title: 'High-Traffic & Performance',
        body: 'Systems that hold when a live event starts: hot paths profiled with pprof, traces and dashboards in place before launch, capacity decided ahead of the spike instead of during it.',
      },
      {
        icon: '✓',
        title: 'Testing & Delivery',
        body: 'Hermetic tests that run in seconds, benchmarks and pprof before an optimisation rather than after it, and CI that publishes releases people install with brew or apt.',
      },
      {
        icon: '◈',
        title: 'Technical Leadership',
        body: 'Architecture reviews, mentoring and code review — a second opinion before the expensive decision, and a team that can maintain what it ships.',
      },
    ] satisfies Service[],
  },

  /* ─────────── projects (horizontal scroller) ─────────── */
  projects: {
    overline: '// 05 — selected work',
    heading: { lead: 'Selected', dim: 'work' },
    /* A backend portfolio has nothing to screenshot, so each card states the
       constraint and what was built. The product is context; the system is
       the work. No stack line — the list would be the same handful of names
       on every card. */
    note: 'A selection — these are the ones with a public URL. Most of what I build never gets one.',
    scrollHint: '↔ scroll',
    items: [
      {
        code: '001 / SHORTS',
        title: 'Aparat Shorts',
        body: 'The backend behind a Reels-style short-video feed — upload, processing and delivery. Carries 100k+ uploads a day and had to stay predictable while the product shipped weekly.',
        href: 'https://www.aparat.com/shorts',
      },
      {
        code: '002 / GAME CLUB',
        title: 'Game Club — Aparat Sport',
        body: 'A gamification platform on top of live sports: scoring, predictions, quizzes, missions, leagues and rankings for 3M+ users. Event-driven on Kafka and built for the spike that lands the second a match kicks off.',
        href: 'https://www.aparatsport.ir/',
      },
      {
        code: '003 / FILIMOCAST',
        title: 'FilimoCast',
        body: 'Casting for Filimo: the phone browses and drives, the TV only plays. Two Android apps over a shared protocol module in plain Kotlin, so the two sides cannot drift apart, and a real-time transport with device pairing and state sync — where anything past a few hundred milliseconds is felt rather than measured.',
        href: null,
      },
      {
        code: '004 / CHAT',
        title: 'Chat Service',
        body: 'Messaging across channels: chat APIs and workflows on WebSocket and event-driven patterns, holding 800k+ concurrent connections without the tail latency creeping up.',
        href: null,
      },
      {
        code: '005 / WISHLY',
        title: 'Wishly',
        body: 'My own product. Wishlists and birthday reminders — friends see what you actually want, without spoilers or duplicates, and get nudged by email or SMS a few days ahead. Three languages, Persian included.',
        href: 'https://wishly.info',
      },
      {
        code: '006 / GOV',
        title: 'National education platforms',
        body: "National-scale services for Iran's largest government organisation: financial aid, loans, registration and core administrative systems. The requirement that shaped every decision was that they cannot go down.",
        href: null,
      },
      {
        code: '007 / HOMA',
        title: 'Homa',
        body: 'A peer-to-peer terminal chat, open source and mine. Two people exchange one address and then talk directly — WireGuard through NAT, with a relay only when no direct path can be made. No accounts, nothing in the middle that keeps messages, and either side can call.',
        href: 'https://github.com/Serajian/homa',
      },
      {
        code: '008 / SROSHA',
        title: 'Srosha',
        body: 'An asynchronous notification service. One gRPC call is acknowledged immediately, then delivered out of band across eight channels, at least once, with per-channel retry. Intake and delivery scale apart, so a dead provider never blocks a new request.',
        href: 'https://github.com/Serajian/srosha',
      },
      {
        code: '009 / KHANA',
        title: 'Khana',
        body: 'A desktop app for reading code — my own, open source, in Rust. An agent writes faster than a terminal can show it, so Khana watches the folder and opens each file as it changes. Native rather than a browser in a window: 22 MB installed and 75 MB of memory at rest, because the RAM belongs to the work.',
        href: 'https://serajian.github.io/khana/',
      },
      {
        code: '010 / PASOORCHI',
        title: 'Srosha Studio',
        body: 'My game studio: the Iranian games we grew up with, rebuilt for the phone. First up is Pasoorchi, four-player online card games — Shelem first, then Hokm and Bidel. Play whoever is online, a private table by code or link, or friends in the same room. Coming soon to Cafe Bazaar.',
        href: 'https://srosha.ir/',
      },
    ] satisfies Project[],
    /** the dashed card that closes the row — {years} is filled from CAREER_START */
    outro: {
      title: '+ plenty<br>more',
      body: '{years} years of services that never got a landing page — internal APIs, data migrations, integrations, ops tooling.',
      cta: 'The CV has the full list',
      href: '/Mohsen-Serajian-Resume.pdf',
    },
  },

  /* ─────────── live sites of my own ─────────── */
  /* Not client work and not case studies, so they are kept out of selected
     work: free sites I run myself and send people to. A directory listing
     rather than cards — the address is the point. */
  live: {
    overline: '// 06 — elsewhere',
    heading: { lead: 'Also', dim: 'live' },
    intro:
      'Small sites of my own, free and public. Mostly Persian, mostly things I got tired of explaining twice.',
    items: [
      {
        name: 'Dezhnebesht',
        host: 'learn.mohsenserajian.ir',
        body: 'A bilingual encyclopedia — Persian and English, side by side.',
        href: 'https://learn.mohsenserajian.ir',
        fa: true,
      },
      {
        name: 'Bookshelf',
        host: 'books.mohsenserajian.ir',
        body: 'Programming books as narrated, animated Persian lessons.',
        href: 'https://books.mohsenserajian.ir',
        fa: true,
      },
    ] satisfies LiveSite[],
  },

  /* ─────────── contact ─────────── */
  contact: {
    overline: '// 07 — location',
    heading: { lead: 'Contact', dim: 'me' },
    links: [
      {
        label: 'Email',
        value: 'serajian.mohsen@gmail.com',
        href: 'mailto:serajian.mohsen@gmail.com',
        icon: 'mail',
      },
      {
        label: 'Telegram',
        value: '@mohsenserajian',
        href: 'https://t.me/mohsenserajian',
        icon: 'telegram',
      },
      {
        label: 'LinkedIn',
        value: 'in/mohsen-serajian',
        href: 'https://linkedin.com/in/mohsen-serajian',
        icon: 'linkedin',
      },
      {
        label: 'GitHub',
        value: 'github.com/Serajian',
        href: 'https://github.com/Serajian',
        icon: 'github',
      },
      { label: 'Location', value: LOCATION_LABEL, href: null, icon: 'location' },
    ] satisfies ContactLink[],
    /* No form: a static site can't send mail on its own, and a contact form
       that needs a third party to work is worse than an address that always
       does. */
    lead: 'Email or Telegram is the fastest way to reach me.',
    /* the page used to end on a list of addresses — this is the ask */
    cta: { label: 'Email me', href: 'mailto:serajian.mohsen@gmail.com' },
  },

  /* ─────────── sidebar socials + footer ─────────── */
  socials: [
    { title: 'GitHub', href: 'https://github.com/Serajian', icon: 'github' },
    { title: 'LinkedIn', href: 'https://linkedin.com/in/mohsen-serajian', icon: 'linkedin' },
    { title: 'Telegram', href: 'https://t.me/mohsenserajian', icon: 'telegram' },
    { title: 'Email', href: 'mailto:serajian.mohsen@gmail.com', icon: 'mail' },
  ] satisfies Social[],

  footer: {
    left: '© 2026 Mohsen Serajian — built with too much coffee',
    /* no legal pages: nothing here collects data, and an Impressum is a
       German requirement this site is not under */
    links: [] as { label: string; href: string }[],
  },

  /* ─────────── boot sequence ─────────── */
  boot: {
    lines: [
      '> booting portfolio.sh',
      '> mounting /dev/experience',
      '> loading go modules …ok',
      '> compiling shaders …ok',
      '> starting server on :2026',
    ],
  },
} as const;

export type Site = typeof site;
