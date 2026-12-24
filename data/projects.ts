// Project data for section 04 (Projects). Edit here to add or change a project. No UI code needs to change.
// Text is supplied by the owner. Do not invent features, metrics or client names.
//
// To add a project:
//  1. Put the screenshot at public/projects/<slug>/cover.webp (or cover.png / cover.jpg). That file is
//     the source of truth and is never overwritten. Run `npm run assets`: it writes frame.webp next to it.
//  2. Add an entry below, newest first. Demos go last, after client work.
//  frame: "laptop" or "monitor" (websites) or "phone" (mobile apps). Every frame of a kind is identical.
//         The pipeline fits the screenshot to the frame size in data/frames.ts:
//         laptop 1440x1024, phone 824x1830, monitor 1920x1080.
//          A screenshot that already has the frame's shape (within 1%) is only resized, never cropped.
//  focusY: where the crop window sits when the screenshot is taller than the frame, 0 = top, 100 = bottom.
//  focusX: optional, where it sits when the sides have to be cut, 0 = left, 100 = right (default 50).
//          Change either and run `npm run assets` to show a different part of the screenshot.
//  trim:   optional { top, bottom, left, right } in pixels of the source, cut before scaling. Use it to
//          remove browser tabs, address bar, scrollbar, taskbar or clock.
//  link: { type: "live", url } shows a button, { type: "repo", url } shows a button,
//        { type: "demo", url } shows a button for a demo that is not client work,
//        { type: "private" } shows a "Private project" label with no button.

import type { FrameKind } from "./frames.ts";

export type ProjectLink =
  | { type: "live"; url: string }
  | { type: "demo"; url: string }
  | { type: "repo"; url: string }
  | { type: "private" };

export type Project = {
  slug: string;
  frame: FrameKind;
  focusY: number;
  focusX?: number;
  trim?: { top?: number; bottom?: number; left?: number; right?: number };
  title: string;
  role: string;
  year: string;
  stack: string[];
  /** "\n" starts a new line. */
  description: string;
  link: ProjectLink;
};

export const projects: Project[] = [
  {
    slug: "web-zakat",
    frame: "laptop",
    focusY: 0,
    trim: { left: 325, right: 325, bottom: 177 }, // empty page margins around the 1190px content column
    title: "Mosque Zakat System",
    role: "Full-stack Developer",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Supabase"],
    description:
      "Problem: Zakat recipient data for each neighborhood (RT) was often miscommunicated, and reports were not real-time.\nWhat I built: An app for admins, collectors and RT coordinators to track donations and rice stock.\nResult: Transparent data that updates in real time and exports quickly.",
    link: { type: "private" },
  },
  {
    slug: "w-spread",
    frame: "phone",
    focusY: 0,
    title: "W-Spread App",
    role: "Full-stack Developer",
    year: "2026",
    stack: ["React Native", "Supabase"],
    description:
      "Decision support system (DSS) app for forecasting financial health. I contributed from planning through development.",
    link: { type: "private" },
  },
  {
    slug: "sugar-measurer",
    frame: "laptop",
    focusY: 0,
    title: "Sugar Measurer Website",
    role: "Tech Lead & Backend Engineer",
    year: "2026",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    description:
      "Problem: Users could not see the measurer at work in every zone at once, so transactions were less transparent.\nWhat I built: The entire backend for the measurer, finance and admin modules.\nResult: One website that covers many zones and integrates with one device.",
    link: { type: "private" },
  },
  {
    slug: "sidigs-app",
    frame: "monitor",
    focusY: 0,
    trim: { right: 15 }, // page scrollbar (columns 1905-1919 of the 1920x1080 capture)
    title: "Sidigs App",
    role: "Part-time Full-stack Developer",
    year: "2025 - 2026",
    stack: ["Laravel", "Vue", "MySQL"],
    description:
      "Digital learning system for internal and client use. I developed and maintained user management, learning materials, evaluations, and learning progress reports. The link opens the company's landing page, not the system I worked on.",
    link: { type: "live", url: "https://sidigs.com" },
  },
  {
    slug: "sme-website",
    frame: "laptop",
    focusY: 0,
    title: "Bakery Business System",
    role: "Full-stack Developer",
    year: "2024",
    stack: ["Next.js", "Express.js", "Node.js", "PostgreSQL"],
    description:
      "Full-stack bakery ordering system. Features include a cart, receipt printing, payment gateway and filterable financial analytics.",
    link: { type: "private" },
  },
  {
    slug: "ukk-exam-website",
    frame: "laptop",
    focusY: 0,
    title: "UKK Exam Website",
    role: "Full-stack Developer",
    year: "2024",
    stack: ["Next.js", "Express.js", "Node.js", "PostgreSQL"],
    description:
      "Exam website for Universitas Tribhuwana Tunggadewi's UKK. Features include exam point settings, answer keys, and token-based exam access.",
    link: { type: "private" },
  },
  {
    slug: "order-queue-demo",
    frame: "laptop",
    focusY: 0,
    title: "Order & Queue Demo",
    role: "Full-stack Developer",
    year: "2026",
    stack: ["Next.js"],
    description:
      "Problem: When a restaurant is crowded, orders are hard to manage.\nWhat I built: A POS demo with a live order queue and an owner view of daily sales and regular customers.\nStatus: Prototype with sample data, not client work.",
    link: { type: "demo", url: "https://retail-ops-demo.vercel.app" },
  },
];

export const projectsCopy = {
  title: "Projects",
  privateLabel: "Private project",
  liveLabel: "Live site",
  demoLabel: "Open demo",
  repoLabel: "Repository",
  indexLabel: "Project index",
  progressLabel: "Project progress",
};