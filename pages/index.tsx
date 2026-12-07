import { GetStaticProps } from "next";
import Head from "next/head";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

import FloatingPlayer from "../components/FloatingPlayer";
import Emoji from "../components/Emoji";
import ProjectsDisclosure from "../components/ProjectsDisclosure";
import songs from "../public/musics/songs.json";

import { VscGithub } from "react-icons/vsc";
import { ImYoutube } from "react-icons/im";
import {
  FaLinkedinIn,
  FaXTwitter,
  FaPlaneUp,
  FaYoutube,
  FaSatellite,
} from "react-icons/fa6";
import { SiDiscord } from "react-icons/si";
import { RiInstagramLine } from "react-icons/ri";
import { HiOutlineEnvelope, HiOutlineArrowDownTray, HiArrowUpRight } from "react-icons/hi2";

export const getStaticProps: GetStaticProps = async () => {
  let repos: any[] = [];
  try {
    const res = await fetch("https://api.github.com/users/zf4ke/repos?per_page=100");
    const full = await res.json();
    if (Array.isArray(full)) {
      repos = full
        .filter((r) => !r.fork && r.name !== "zF4ke")
        .map((r) => ({ name: r.name, url: r.svn_url, stars: r.stargazers_count }))
        .sort((a, b) => b.stars - a.stars);
    }
  } catch (e) {
    repos = [];
  }

  return { props: { songs, repos }, revalidate: 3600 };
};

type Song = {
  name: string;
  url: string;
};

type Project = {
  name: string;
  icon: string;
  umbrella?: string;
  tag: string;
  blurb: string;
  tech: string[];
  img?: string;
  live?: string;
  liveLabel?: string;
  download?: string;
  code?: string;
  isPrivate?: boolean;
};
type Props = { songs: Song[]; repos: any[] };

function getAge(dateString: string) {
  const today = new Date();
  const birth = new Date(dateString);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}
const AGE = getAge("2004/10/07");

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const FEATURED: Project[] = [
  {
    name: "Ada",
    icon: "/images/project-icons/ada.svg",
    umbrella: "AI",
    tag: "AI assistant",
    blurb:
      "A personal AI assistant for Windows that remembers what matters and keeps working while you talk. Ada runs several tasks in the background that you can inspect, steer or stop from chat, keeps notes with their sources, and revisits them while idle to find useful connections. Ask it for a new tool and it builds a plugin; ask it to change how it works and it edits its own source through checked builds. It uses your browser and desktop apps, replies with charts and calculators you can adjust, works with OpenRouter, subscriptions or local models, and syncs knowledge between PCs.",
    tech: ["TypeScript", "Electron", "React", "SQLite", "LLM agents"],
    img: "/images/projects/ada.png",
    live: "https://github.com/zF4ke/ada/releases/latest",
    liveLabel: "Download for Windows",
    code: "https://github.com/zF4ke/ada",
  },
  {
    name: "Sophia",
    icon: "/images/project-icons/sophia.svg",
    umbrella: "AI",
    tag: "AI agent",
    blurb:
      "A self-hosted AI agent for Discord that plans and carries out multi-step tasks. She researches server history and the web, writes and runs code in an isolated Docker workspace, analyzes files and media, and remembers useful context between conversations. You can redirect her mid-task, resume saved work, and schedule follow-ups. She also drafts reusable skills from completed work, with actions governed by explicit user permissions.",
    tech: ["TypeScript", "discord.js", "LLM tools", "SQLite", "Docker"],
    img: "/images/projects/sophia.png",
    live: "https://zf4ke.github.io/sophia",
    liveLabel: "Website & docs",
    code: "https://github.com/zF4ke/sophia",
  },  {
    name: "ModernBazaar",
    icon: "/images/project-icons/modernbazaar.svg",
    umbrella: "Web",
    tag: "Full-stack",
    blurb:
      "A market analytics platform for Hypixel SkyBlock with live price and volume tracking, historical charts, and trading opportunity scoring. A Java/Spring Boot backend and TypeScript/Next.js dashboard run with PostgreSQL, Docker, and Prometheus/Grafana monitoring. Includes Auth0 login and Stripe subscriptions.",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "Grafana", "Docker"],
    img: "/images/projects/modern-bazaar.png",
    code: "https://github.com/zF4ke/ModernBazaar",
  },  {
    name: "ATLAS Onboard Video & SLAM",
    icon: "/images/link-icons/aerotec.png",
    umbrella: "Robotics",
    tag: "Drones",
    blurb:
      "Onboard and ground-station software for the ATLAS drone, with low-latency WifiBroadcast video and a selectable RTSP backup over ZeroTier. Runs RealSense-based ORB-SLAM3 and YOLO person detection through DeepStream/TensorRT on a Jetson. MAVLink controls each mode independently, while a supervisor restarts failed processes.",
    tech: ["Python", "GStreamer", "ORB-SLAM3", "TensorRT", "MAVLink"],
    img: "/images/projects/atlas-swai.png",
    isPrivate: true,
  },  {
    name: "Timebox",
    icon: "/images/project-icons/timebox.png",
    umbrella: "AI",
    tag: "Multi-agent",
    blurb:
      "A desktop scheduler that turns plain-language tasks and deadlines into a weekly study plan. Five specialist AI agents critique and vote on drafts, while a planner revises the schedule toward a configurable approval quorum. Exports calendar files and includes a benchmark suite for comparing model quality and cost.",
    tech: ["Electron", "React", "TypeScript", "OpenRouter"],
    img: "/images/projects/timebox.png",
    live: "https://zf4ke.github.io/timebox",
    code: "https://github.com/zF4ke/timebox",
  },  {
    name: "Pixel Party Spots",
    icon: "/images/project-icons/spots.svg",
    umbrella: "Games",
    tag: "Solver",
    blurb:
      "An interactive map of every Pixel Party floor that marks the spots reaching the most colors for each round speed. It runs the same distance-transform solver as my practice server, so the numbers match in game. You can select an area to search, pin spots, show a heatmap of reachable colors, and download a high-resolution image.",
    tech: ["TypeScript", "React", "Vite", "Canvas"],
    img: "/images/projects/spots.png",
    live: "https://spots.zf4ke.me",
  },  {
    name: "Buckshot Roulette Solver",
    icon: "/images/project-icons/buckshot.png",
    umbrella: "Games",
    tag: "Game solver",
    blurb:
      "An offline desktop solver for Buckshot Roulette. Enter the visible round state and a Python engine uses memoized expectimax with time-bounded iterative deepening to recommend a move, estimate its odds, and explain the choice. Electron and React provide the interface.",
    tech: ["Electron", "React", "TypeScript", "Python"],
    img: "/images/projects/buckshot.png",
    download: "https://github.com/zF4ke/Buckshot-Roulette-Solver/releases",
    code: "https://github.com/zF4ke/Buckshot-Roulette-Solver",
  },  {
    name: "Book2English",
    icon: "/images/project-icons/book2english.svg",
    umbrella: "AI",
    tag: "AI tool",
    blurb:
      "A PDF reader that translates text into English or Portuguese and fits it back into the original page layout, preserving illustrations and columns. PDF rendering and translation caching happen in the browser; translation uses OpenRouter with your own API key.",
    tech: ["Next.js", "TypeScript", "pdf.js", "OpenRouter"],
    img: "/images/projects/book2english.png",
    live: "https://book2english.zf4ke.me",
    code: "https://github.com/zF4ke/Book2English",
  },







];

const EXTRA_PROJECTS: Project[] = [
  {
    name: "Poeta",
    icon: "/images/project-icons/poeta.svg",
    umbrella: "AI",
    tag: "NLP",
    blurb:
      "A writing app for rap and poetry with a custom Portuguese phonetic rhyme engine and pronunciation-based English rhymes. Suggests perfect and near rhymes, tracks rhyme schemes and syllable counts, and saves drafts locally without an account. Optional AI helps continue or rewrite lines.",
    tech: ["Next.js", "TypeScript", "TipTap", "OpenRouter"],
    img: "/images/projects/poeta.png",
    live: "https://poeta.zf4ke.me",
    code: "https://github.com/zF4ke/poeta",
  },  {
    name: "Traveller",
    icon: "/images/project-icons/traveller.png",
    umbrella: "Games",
    tag: "Game engine",
    blurb:
      "A multiplayer mystery RPG played through Discord, where solving ciphers drives the story and player progression. A platform-independent TypeScript engine runs data-driven campaigns, while a Next.js dashboard supports content authoring and playable previews.",
    tech: ["TS monorepo", "MongoDB", "discord.js", "Next.js"],
    isPrivate: true,
  },  {
    name: "PalmaSat / MoVe",
    icon: "/images/project-icons/cansat.svg",
    umbrella: "Robotics",
    tag: "Flight software",
    blurb:
      "Python flight software for MoVe, our entry in the 9th edition of CanSat Portugal. Handles sensor readings, camera capture, onboard commands, and radio telemetry for a can-sized satellite.",
    tech: ["Python", "Sensors", "Radio telemetry"],
    code: "https://github.com/zF4ke/cansat-palmasat",
  },  {
    name: "Neuroevolution Flappy Bird",
    icon: "/images/project-icons/neuroevolution.svg",
    umbrella: "AI",
    tag: "Neuroevolution",
    blurb:
      "A JavaScript Flappy Bird simulation where a genetic algorithm evolves neural-network controllers. Each generation uses survival scores to select and mutate networks for the next population.",
    tech: ["JavaScript", "Neural networks", "Genetic algorithms"],
    code: "https://github.com/zF4ke/neuroevolution-flappy-bird",
  },  {
    name: "2D game tutorial",
    icon: "/images/project-icons/jogo2d.svg",
    umbrella: "Games",
    tag: "Game development",
    blurb:
      "Source code for my YouTube series on building a 2D fighting game from scratch in vanilla JavaScript, including canvas rendering, sprite animation, and player controls.",
    tech: ["JavaScript", "Canvas", "Sprite animation"],
    live: "https://youtube.com/@zFake",
    liveLabel: "YouTube",
    code: "https://github.com/zF4ke/jogo2d-javascript",
  },



];

const EXPERIENCE = [
  {
    role: "Software & AI",
    org: "AeroTec ATLAS",
    period: "2025 to now",
    url: "https://aerotec.pt/atlas",
    Icon: FaPlaneUp,
    note: "I build onboard and ground-station software for autonomous drones. My work includes GStreamer/ROS 2 video pipelines, Jetson-based SLAM and person detection, and MAVLink control of independent onboard subsystems.",
  },
  {
    role: "Programming content creator",
    org: "YouTube, zFake",
    period: "2021 to now",
    url: "https://youtube.com/@zFake",
    Icon: FaYoutube,
    note: "I teach coding, science and math to a Portuguese-speaking audience, including a full series on building a 2D game from scratch.",
  },
  {
    role: "Avionics, PalmaSat",
    org: "CanSat Portugal",
    period: "2022",
    url: "https://github.com/zF4ke/cansat-palmasat",
    Icon: FaSatellite,
    note: "Co-built the flight software for a can-sized satellite: telemetry, sensors and radio downlink. The team won the national Technical Performance Award.",
  },
];

const SKILLS = [
  {
    label: "Web & desktop",
    items: [
      { name: "JavaScript", icon: `${DEV}/javascript/javascript-original.svg` },
      { name: "TypeScript", icon: `${DEV}/typescript/typescript-original.svg` },
      { name: "React", icon: `${DEV}/react/react-original.svg` },
      { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
      { name: "Electron", icon: `${DEV}/electron/electron-original.svg` },
      { name: "Tailwind", icon: `${DEV}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    label: "AI & vision",
    items: [
      { name: "Python", icon: `${DEV}/python/python-original.svg` },
      { name: "PyTorch", icon: `${DEV}/pytorch/pytorch-original.svg` },
      { name: "OpenCV", icon: `${DEV}/opencv/opencv-original.svg` },
      { name: "LLM agents", icon: null },
      { name: "DeepStream", icon: "https://cdn.simpleicons.org/nvidia/76B900" },
      { name: "TensorRT", icon: "https://cdn.simpleicons.org/nvidia/76B900" },
    ],
  },
  {
    label: "Backend & data",
    items: [
      { name: "Java", icon: `${DEV}/java/java-original.svg` },
      { name: "Spring Boot", icon: `${DEV}/spring/spring-original.svg` },
      { name: "PostgreSQL", icon: `${DEV}/postgresql/postgresql-original.svg` },
      { name: "MongoDB", icon: `${DEV}/mongodb/mongodb-original.svg` },
      { name: "Node.js", icon: `${DEV}/nodejs/nodejs-original.svg` },
      { name: "SQLite", icon: `${DEV}/sqlite/sqlite-original.svg` },
    ],
  },
  {
    label: "Tools & robotics",
    items: [
      { name: "Git", icon: `${DEV}/git/git-original.svg` },
      { name: "Linux", icon: `${DEV}/linux/linux-original.svg` },
      { name: "Docker", icon: `${DEV}/docker/docker-original.svg` },
      { name: "ROS 2", icon: "https://cdn.simpleicons.org/ros/white" },
      { name: "GStreamer", icon: null },
      { name: "MAVLink", icon: null },
    ],
  },
];

const SOCIALS = [
  { name: "GitHub", url: "https://github.com/zf4ke", Icon: VscGithub },
  { name: "YouTube", url: "https://youtube.com/@zFake", Icon: ImYoutube },
  { name: "LinkedIn", url: "https://linkedin.com/in/zf4ke", Icon: FaLinkedinIn },
  { name: "Discord", url: "https://discord.com/users/676156690395037713/", Icon: SiDiscord },
  { name: "X", url: "https://twitter.com/zF4ked", Icon: FaXTwitter },
  { name: "Instagram", url: "https://instagram.com/zf4ked/", Icon: RiInstagramLine },
];

// One line per project for the list; the full blurb opens in the project view.
const SHORT: Record<string, string> = {
  Ada: "Personal AI assistant that remembers, works in the background and rewrites itself.",
  Sophia: "Self-hosted AI agent for Discord that plans and runs multi-step tasks.",
  ModernBazaar: "Live prices, charts and trade scoring for the Hypixel SkyBlock bazaar.",
  "ATLAS Onboard Video & SLAM": "Video links, SLAM and person detection for the ATLAS drone.",
  "Pixel Party Spots": "Shows the best place to stand on every Pixel Party floor.",
  Timebox: "Study planner where five AI agents vote on your week.",
  Book2English: "Translates PDFs and fits the text back into the original layout.",
  "Buckshot Roulette Solver": "Tells you the best move in Buckshot Roulette, and why.",
  Traveller: "A mystery RPG on Discord where solving ciphers moves the story.",
  Poeta: "Writing app for rap and poetry with a Portuguese rhyme engine.",
  "PalmaSat / MoVe": "Flight software for our CanSat Portugal satellite.",
  "Neuroevolution Flappy Bird": "Flappy Bird played by neural networks that evolve each generation.",
  "2D game tutorial": "Code from my YouTube series on a 2D fighting game in JavaScript.",
};

function ProjectLinks({ p, big = false }: { p: Project; big?: boolean }) {
  const primary = big
    ? "inline-flex h-10 items-center gap-2 rounded-full bg-accent-500 px-4 text-sm font-500 text-white transition-colors hover:bg-accent-400"
    : "inline-flex items-center gap-1 text-sm text-zinc-300 transition-colors hover:text-white";
  const secondary = big
    ? "inline-flex h-10 items-center gap-2 rounded-full border border-line2 px-4 text-sm font-500 text-zinc-200 transition-colors hover:bg-white/5"
    : "inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-white";
  const stop = (e: MouseEvent) => e.stopPropagation();
  return (
    <>
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" onClick={stop} className={primary}>
          {p.liveLabel || "Website"} <HiArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {p.download && (
        <a href={p.download} target="_blank" rel="noreferrer" onClick={stop} className={primary}>
          Download <HiArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noreferrer" onClick={stop} className={secondary} aria-label={big ? undefined : `${p.name} code`}>
          <VscGithub className="h-4 w-4" /> {big && "Code"}
        </a>
      )}
      {p.isPrivate && big && <span className="text-sm text-zinc-500">Private repo</span>}
    </>
  );
}

function Icon({ src, size = "h-5 w-5" }: { src: string; size?: string }) {
  /* eslint-disable-next-line @next/next/no-img-element */
  return <img src={src} alt="" draggable={false} className={`${size} shrink-0 select-none object-contain`} loading="lazy" />;
}

function ProjectIcon({ p }: { p: Project }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img src={p.icon} alt="" className="mr-2 inline-block h-5 w-5 shrink-0 object-contain align-[-0.2em]" loading="lazy" />
  );
}

/** Stand-in for a missing screenshot: the project's icon over its own blurred glow and a dot grid. */
function Cover({ p, className }: { p: Project; className: string }) {
  return (
    <div className={`relative isolate grid place-items-center overflow-hidden bg-surface2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.icon} alt="" aria-hidden className="absolute h-[140%] w-auto -z-10 scale-150 object-contain opacity-25 blur-3xl" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:14px_14px]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.icon} alt={p.name} className="h-14 w-14 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-110" />
    </div>
  );
}

function ProjectThumb({ p, tall = false }: { p: Project; tall?: boolean }) {
  const h = tall ? "h-72 sm:h-80" : "h-52";
  if (!p.img) return <Cover p={p} className={`${h} w-full`} />;
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img src={p.img} alt={p.name} className={`${h} w-full object-cover object-top`} loading="lazy" />
  );
}

function TagPills({ umbrella, tag, size = "sm" }: { umbrella?: string; tag: string; size?: "sm" | "md" }) {
  const pad = size === "md" ? "px-2.5 py-1 text-[11px]" : "px-2 py-0.5 text-[10px]";
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {umbrella && (
        <span className={`rounded-full bg-white/[0.05] font-jetbrains text-zinc-400 ring-1 ring-white/10 ${pad}`}>
          {umbrella}
        </span>
      )}
      <span className={`rounded-full bg-accent-500/12 font-jetbrains text-accent-300 ring-1 ring-accent-500/20 ${pad}`}>
        {tag}
      </span>
    </span>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <article
      onClick={onOpen}
      className="card reveal group cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface/70 shadow-lift hover:border-accent-500/40 hover:bg-surface"
    >
      <div className="overflow-hidden border-b border-line">
        <div className="transition-transform duration-500 group-hover:scale-[1.03]">
          <ProjectThumb p={p} />
        </div>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="inline-flex items-center text-lg font-600 text-white"><ProjectIcon p={p} />{p.name}</h3>
          <div className="shrink-0">
            <TagPills umbrella={p.umbrella} tag={p.tag} size="md" />
          </div>
        </div>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-400">{p.blurb}</p>
        <div className="mt-4 flex items-center gap-4 text-sm">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 font-500 text-accent-300 hover:text-accent-400 transition-colors"
            >
              {p.liveLabel || "Website"} <span aria-hidden="true">↗</span>
            </a>
          )}
          {p.download && (
            <a
              href={p.download}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 font-500 text-accent-300 hover:text-accent-400 transition-colors"
            >
              Download <span aria-hidden="true">↗</span>
            </a>
          )}
          {p.code && (
            <a
              href={p.code}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 font-500 text-zinc-300 hover:text-white transition-colors"
            >
              <VscGithub className="h-4 w-4" /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectTile({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const stop = (e: MouseEvent) => e.stopPropagation();
  return (
    <article
      onClick={onOpen}
      className="card group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-line bg-surface/70 hover:border-accent-500/40 hover:bg-surface"
    >
      <div className="overflow-hidden border-b border-line">
        {p.img ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={p.img} alt={p.name} loading="lazy" className="h-36 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
        ) : (
          <Cover p={p} className="h-36 w-full" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="inline-flex items-center font-600 text-white">
            <ProjectIcon p={p} />
            {p.name}
          </h3>
          <span className="mt-0.5 shrink-0 rounded-full bg-accent-500/12 px-2 py-0.5 font-jetbrains text-[10px] text-accent-300 ring-1 ring-accent-500/20">{p.tag}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{SHORT[p.name] ?? p.blurb}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="truncate font-jetbrains text-[11px] text-zinc-600">{p.tech.slice(0, 3).join(", ")}</span>
          <div className="flex shrink-0 items-center gap-3 text-sm">
            {(p.live || p.download) && (
              <a href={p.live || p.download} target="_blank" rel="noreferrer" onClick={stop} className="font-500 text-accent-300 transition-colors hover:text-accent-200">
                {p.live ? p.liveLabel || "Website" : "Download"} <span aria-hidden="true">↗</span>
              </a>
            )}
            {p.code && (
              <a href={p.code} target="_blank" rel="noreferrer" onClick={stop} aria-label={`${p.name} code`} className="text-zinc-500 transition-colors hover:text-white">
                <VscGithub className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Projects not on this page: about 144 counted in December 2026 across GitHub (forks left out),
 * the local project folders and the archive, big repos counted by their parts, minus the 13 above.
 */
const MORE_PROJECTS = 130;

function MoreProjectsTile() {
  return (
    <article className="card flex flex-col justify-center rounded-xl border border-dashed border-line bg-surface/30 p-6">
      <p className="font-jetbrains text-3xl font-600 text-accent-300">{MORE_PROJECTS}+</p>
      <p className="mt-1 font-600 text-white">more projects</p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
        Most are private. Games, bots, mods and tools I&apos;ve been making since I was 10.
      </p>
    </article>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div onClick={onClose} className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm sm:p-8">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        onClick={(e) => e.stopPropagation()}
        className="modal-in relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface shadow-2xl shadow-black/60"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-black/50 text-zinc-300 backdrop-blur transition-colors hover:bg-black/70 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {p.img && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={p.img} alt="" className="aspect-[16/9] w-full border-b border-line object-cover object-top" />
        )}
        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-2.5">
            <Icon src={p.icon} />
            <h3 className="text-xl font-600 text-white">{p.name}</h3>
          </div>
          <p className="mt-4 leading-relaxed text-zinc-300">{p.blurb}</p>
          <p className="mt-4 font-jetbrains text-[13px] text-zinc-500">{p.tech.join(", ")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <ProjectLinks p={p} big />
          </div>
        </div>
      </div>
    </div>
  );
}

const NOW = [
  ["studying", "MSc Computer Science and Engineering, IST"],
  ["working", "drone software at AeroTec ATLAS"],
  ["building", "Ada, a personal AI assistant"],
];

const SLUGS: Record<string, string> = { "Pixel Party Spots": "spots", "Buckshot Roulette Solver": "buckshot" };
const slug = (p: Project) => SLUGS[p.name] ?? p.name.split(/[ /]/)[0].replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
const TERM_PROJECTS = [...FEATURED, ...EXTRA_PROJECTS].slice(0, 8);

type TermEntry = { id: number; cmd: string; lines: string[]; project?: Project; jukebox?: boolean };
type JukeboxAction = "play" | "pause" | "stop" | "next" | "prev";

const TERM_COMMANDS = ["help", "ls", "cat", "jukebox", "clear"];
const JUKEBOX_ACTIONS: JukeboxAction[] = ["play", "pause", "stop", "next", "prev"];

function projectSlugsMatching(q: string): string[] {
  return TERM_PROJECTS.filter((p) => slug(p).startsWith(q) || p.name.toLowerCase().startsWith(q)).map(slug);
}

function completeInput(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.startsWith("cat ")) {
    const arg = raw.slice(4).toLowerCase();
    const candidates = ["now.txt", ...TERM_PROJECTS.map((p) => `${slug(p)}/README`)];
    const byName = TERM_PROJECTS.filter((p) => p.name.toLowerCase().startsWith(arg)).map((p) => `${slug(p)}/README`);
    const matches = Array.from(new Set([...candidates.filter((c) => c.toLowerCase().startsWith(arg)), ...byName]));
    if (matches.length === 1) return `cat ${matches[0]}`;
    if (matches.length > 1) return `cat ${commonPrefix(matches)}`;
    return raw;
  }
  if (lower.startsWith("ls ")) {
    const arg = raw.slice(3).toLowerCase();
    const matches = ["projects/", "bin/"].filter((c) => c.startsWith(arg));
    if (matches.length === 1) return `ls ${matches[0]}`;
    return raw;
  }
  if (lower.startsWith("jukebox ") || lower.startsWith("./jukebox ")) {
    const prefix = lower.startsWith("./") ? "./jukebox " : "jukebox ";
    const arg = lower.slice(prefix.length);
    const matches = JUKEBOX_ACTIONS.filter((c) => c.startsWith(arg));
    if (matches.length === 1) return `${prefix}${matches[0]}`;
    if (matches.length > 1) return `${prefix}${commonPrefix(matches)}`;
    return raw;
  }
  if (lower.startsWith("./")) {
    return "./jukebox".startsWith(lower) ? "./jukebox" : raw;
  }
  if (!raw.includes(" ")) {
    const matches = Array.from(new Set([...TERM_COMMANDS, ...projectSlugsMatching(lower)])).filter((c) => c.startsWith(lower));
    if (matches.length === 1) return matches[0];
    if (matches.length > 1) return commonPrefix(matches);
  }
  return raw;
}

function commonPrefix(items: string[]): string {
  let prefix = items[0] ?? "";
  for (const item of items.slice(1)) {
    while (!item.toLowerCase().startsWith(prefix.toLowerCase())) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

function Terminal({
  onOpen,
  songNames,
  onJukeboxCommand,
}: {
  onOpen: (p: Project) => void;
  songNames: string[];
  onJukeboxCommand: (action: JukeboxAction) => void;
}) {
  const [open, setOpen] = useState<Project | null>(null);
  const [typed, setTyped] = useState(0);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TermEntry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const text = open ? SHORT[open.name] ?? open.blurb : "";

  const body = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setTyped(text.length);
    setTyped(0);
    const id = setInterval(() => setTyped((n) => (n >= text.length ? (clearInterval(id), n) : n + 2)), 16);
    return () => clearInterval(id);
  }, [open, text]);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [open, typed, entries]);

  function runCommand(rawCmd: string) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    setHistory((h) => [cmd, ...h]);
    setHistIdx(-1);
    const lower = cmd.toLowerCase();

    if (lower === "clear") {
      setEntries([]);
      setOpen(null);
      return;
    }
    const jukeboxMatch = lower.match(/^(?:\.\/)?jukebox(?:\s+(play|pause|stop|next|prev|list))?$/);
    if (jukeboxMatch) {
      const action = jukeboxMatch[1];
      if (!action || action === "list") {
        const list = songNames.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n.replace(/\.mp3$/i, "").replace(/_/g, " ")}`);
        setEntries((e) => [...e, { id: Date.now(), cmd, lines: list, jukebox: true }]);
      } else {
        onJukeboxCommand(action as JukeboxAction);
        const line =
          action === "play" ? "playing music" :
          action === "pause" ? "paused music" :
          action === "stop" ? "stopped music" :
          action === "next" ? "next track" : "previous track";
        setEntries((e) => [...e, { id: Date.now(), cmd, lines: [line], jukebox: true }]);
      }
      return;
    }
    if (lower === "help") {
      setEntries((e) => [
        ...e,
        { id: Date.now(), cmd, lines: ["commands: help, ls, cat <project>/README, jukebox [play|pause|stop|next|prev], clear"] },
      ]);
      return;
    }
    if (lower === "ls" || lower === "ls projects" || lower === "ls projects/") {
      setEntries((e) => [
        ...e,
        { id: Date.now(), cmd, lines: [...TERM_PROJECTS.map((p) => `${slug(p)}/`), "jukebox*"].join("  ").split("\n") },
      ]);
      return;
    }
    if (lower === "ls bin" || lower === "ls bin/") {
      setEntries((e) => [...e, { id: Date.now(), cmd, lines: ["jukebox*"] }]);
      return;
    }
    if (lower === "cat now.txt") {
      setEntries((e) => [...e, { id: Date.now(), cmd, lines: NOW.map(([k, v]) => `${k}: ${v}`) }]);
      return;
    }
    const target = (lower.startsWith("cat ") ? lower.slice(4).trim() : lower).replace(/\/readme$/i, "").replace(/\/$/, "");
    const byName = TERM_PROJECTS.filter((p) => p.name.toLowerCase().startsWith(target));
    const match =
      TERM_PROJECTS.find((p) => slug(p).toLowerCase() === target) ?? (byName.length === 1 ? byName[0] : undefined);
    if (match) {
      setOpen(match);
      return;
    }
    setEntries((e) => [...e, { id: Date.now(), cmd, lines: [`command not found: ${cmd} (try help)`] }]);
  }

  let t = 150;
  const d = (step: number) => ({ animationDelay: `${(t += step)}ms` });
  const prompt = <span className="text-accent-400">$</span>;
  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/40"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button, a, input")) return;
        inputRef.current?.focus();
      }}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="font-jetbrains text-[11px] text-zinc-500">~/pedro</span>
        <span className="w-[42px]" />
      </div>
      <div ref={body} className="term-scroll h-[17rem] space-y-4 overflow-y-auto px-5 py-5 font-jetbrains text-[13px] leading-6">
        <div>
          <p className="term-line text-zinc-300" style={d(0)}>{prompt} cat now.txt</p>
          {NOW.map(([k, v]) => (
            <p key={k} className="term-line grid grid-cols-[5.5rem_1fr]" style={d(120)}>
              <span className="text-zinc-500">{k}</span>
              <span className="text-zinc-200">{v}</span>
            </p>
          ))}
        </div>
        <div>
          <p className="term-line text-zinc-300" style={d(250)}>{prompt} ls projects/</p>
          <div className="term-line -mx-1.5 flex flex-wrap" style={d(120)}>
            {TERM_PROJECTS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setOpen(p)}
                aria-pressed={open === p}
                className={`rounded px-1.5 transition-colors hover:bg-accent-500/15 hover:text-accent-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent-400 ${
                  open === p ? "bg-accent-500/20 text-accent-200" : "text-accent-300"
                }`}
              >
                {slug(p)}/
              </button>
            ))}
            <button
              type="button"
              onClick={() => runCommand("jukebox")}
              className="rounded px-1.5 text-blue-400 transition-colors hover:bg-blue-500/15 hover:text-blue-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-blue-400"
            >
              jukebox*
            </button>
          </div>
        </div>
        {open && (
          <div>
            <p className="text-zinc-300">{prompt} cat {slug(open)}/README</p>
            <p className="text-zinc-200">
              {text.slice(0, typed)}
              {typed < text.length && <span className="cursor">_</span>}
            </p>
            {typed >= text.length && (
              <p className="mt-1 flex flex-wrap gap-x-3 text-zinc-500">
                <span>{open.tech.slice(0, 4).join(", ")}</span>
                <button type="button" onClick={() => onOpen(open)} className="text-accent-300 transition-colors hover:text-accent-200">
                  open ↗
                </button>
              </p>
            )}
          </div>
        )}
        {entries.map((entry) => (
          <div key={entry.id}>
            <p className="text-zinc-300">{prompt} {entry.cmd}</p>
            {entry.lines.map((line, idx) => (
              <p key={idx} className={entry.jukebox ? "text-blue-300" : "text-zinc-400"}>
                {line}
              </p>
            ))}
          </div>
        ))}
        <form
          className="flex items-center gap-2 text-zinc-300"
          onSubmit={(e) => {
            e.preventDefault();
            const val = input;
            setInput("");
            runCommand(val);
          }}
        >
          {prompt}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
                e.preventDefault();
                setEntries([]);
                setOpen(null);
                return;
              }
              if (e.key === "Tab") {
                e.preventDefault();
                setInput((cur) => completeInput(cur));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                if (history.length === 0) return;
                const next = Math.min(histIdx + 1, history.length - 1);
                setHistIdx(next);
                setInput(history[next]);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const next = histIdx - 1;
                setHistIdx(next);
                setInput(next < 0 ? "" : history[next]);
              }
            }}
            placeholder="type a command (tab to complete)"
            aria-label="Terminal command input"
            spellCheck={false}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-zinc-200 placeholder:text-zinc-600 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}

function Heading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="reveal scroll-mt-24 text-2xl font-600 tracking-tight text-white">
      {children}
    </h2>
  );
}

function BioLink({ href, icon, children }: { href: string; icon: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="whitespace-nowrap text-zinc-200 transition-colors hover:text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" draggable={false} className="mr-1.5 inline h-4 w-4 select-none object-contain align-[-0.15em]" />
      <span className="ulink">{children}</span>
    </a>
  );
}

const Home = ({ songs, repos }: Props) => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [jukeboxCommand, setJukeboxCommand] = useState<{ action: JukeboxAction; id: number } | null>(null);
  const sendJukeboxCommand = (action: JukeboxAction) =>
    setJukeboxCommand((prev) => ({ action, id: (prev?.id ?? 0) + 1 }));
  const featured = FEATURED.slice(0, 2);
  const rest = FEATURED.slice(2);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const els = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const shown = new Set([...FEATURED, ...EXTRA_PROJECTS].map((p) => p.code?.split("/").pop()?.toLowerCase()).filter(Boolean));
  shown.add("portfolio");
  const more = (repos || []).filter((r) => !shown.has(r.name.toLowerCase())).slice(0, 10);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-base font-sans text-zinc-300 antialiased">
      <Head>
        <title>Pedro Silva</title>
        <meta name="description" content="Developer from Portugal. AI agents, web apps and drone software." />
        <link rel="icon" type="image/png" href="/images/character.png" />
        <link rel="apple-touch-icon" href="/images/character.png" />
      </Head>

      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[42rem]" aria-hidden="true" />
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-base/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[76rem] items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="inline-flex items-center gap-2.5 font-jetbrains text-sm text-zinc-300 transition-colors hover:text-white">
            <Icon src="/images/character.png" size="h-8 w-8" />
            Pedro Silva
          </a>
          <div className="hidden items-center gap-1 text-sm text-zinc-400 md:flex">
            {["Projects", "Experience", "Tools", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="rounded-full px-3 py-1.5 transition-colors hover:bg-white/5 hover:text-white">
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/Pedro-Silva-CV.pdf"
              download
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line2 px-3.5 text-sm font-500 text-zinc-300 hover:bg-white/5 hover:text-white press"
            >
              <HiOutlineArrowDownTray className="h-4 w-4" /> CV
            </a>
            <a
              href="mailto:pedrohsilva955@gmail.com"
              className="hidden h-9 items-center rounded-full bg-accent-500 px-4 text-sm font-500 text-white hover:bg-accent-400 sm:inline-flex press"
            >
              Get in touch
            </a>
          </div>
        </nav>
      </header>
      <div className="relative mx-auto max-w-[76rem] px-5 sm:px-8">

        <main id="top">
          <section className="grid gap-12 pt-16 pb-28 sm:pt-28 md:grid-cols-2 lg:gap-24 md:items-center">
            <div>
            <h1 className="reveal text-4xl font-700 leading-[1.08] tracking-tight text-white sm:text-[3.4rem]">
              I like making <br />
              computers <span className="smarter">smarter</span>.
            </h1>
            <div className="reveal mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-zinc-400">
              <p>
                I&apos;m Pedro, a {AGE} year old developer from Portugal <Emoji symbol="🇵🇹" />. I work on AI agents,
                full-stack web, and software for autonomous drones. I like building tools that feel effortless to use
                and help people make smarter decisions.
              </p>
              <p className="text-[16px]">
                Master&apos;s in Computer Science and Engineering at{" "}
                <BioLink href="https://tecnico.ulisboa.pt" icon="/images/link-icons/ist.png">
                  IST
                </BioLink>
                . Software at{" "}
                <BioLink href="https://aerotec.pt/atlas" icon="/images/link-icons/aerotec.png">
                  AeroTec ATLAS
                </BioLink>
                . Outside of code I solve{" "}
                <BioLink href="https://enigmatics.org/profile/zf4ke" icon="/images/link-icons/puzzles.png">
                  puzzles
                </BioLink>{" "}
                and ARGs, and I make{" "}
                <BioLink href="https://youtube.com/@zFake" icon="/images/link-icons/youtube.png">
                  YouTube videos
                </BioLink>
                .
              </p>
            </div>
            <div className="reveal mt-7 flex flex-wrap items-center gap-2">
              <a
                href="mailto:pedrohsilva955@gmail.com"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-500 text-zinc-950 hover:bg-zinc-200 press"
              >
                <HiOutlineEnvelope className="h-4 w-4" /> Email me
              </a>
              {SOCIALS.map(({ name, url, Icon: SocialIcon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="grid h-10 w-10 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <SocialIcon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
            </div>
            <div className="reveal">
              <Terminal onOpen={setSelected} songNames={songs.map((s) => s.name)} onJukeboxCommand={sendJukeboxCommand} />
            </div>
          </section>

          <section className="mx-auto max-w-5xl pb-24">
            <Heading id="projects">Projects</Heading>
            <div className="reveal mt-5 grid gap-4 sm:grid-cols-2">
              {featured.map((p) => (
                <ProjectCard key={p.name} p={p} onOpen={() => setSelected(p)} />
              ))}
            </div>
            <div className="reveal mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <ProjectTile key={p.name} p={p} onOpen={() => setSelected(p)} />
              ))}
            </div>
            <ProjectsDisclosure>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {EXTRA_PROJECTS.map((p) => (
                  <ProjectTile key={p.name} p={p} onOpen={() => setSelected(p)} />
                ))}
                <MoreProjectsTile />
              </div>
              {more.length > 0 && (
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-sm text-zinc-500">More on GitHub</span>
                  {more.map((r) => (
                    <a
                      key={r.name}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line px-3 py-1 font-jetbrains text-[12px] text-zinc-400 hover:border-line2 hover:text-white press"
                    >
                      {r.name}
                    </a>
                  ))}
                </div>
              )}
            </ProjectsDisclosure>
          </section>

          <section className="mx-auto max-w-5xl pb-24">
            <Heading id="experience">Experience</Heading>
            <ol className="relative mt-8">
              {EXPERIENCE.map((e, i) => {
                const now = e.period.includes("now");
                const last = i === EXPERIENCE.length - 1;
                return (
                  <li key={e.org} className="reveal relative grid grid-cols-[2.5rem_1fr] gap-x-5 md:grid-cols-[8rem_2.5rem_1fr]">
                    <p className="hidden pt-2.5 text-right font-jetbrains text-xs text-zinc-500 md:block">{e.period}</p>
                    <div className="relative flex justify-center">
                      {!last && <span className="absolute top-11 bottom-1 w-px bg-line2" />}
                      <span
                        className={`relative z-10 grid h-10 w-10 place-items-center rounded-xl ring-1 ring-inset ${
                          now
                            ? "bg-surface2 text-accent-300 ring-line2"
                            : "bg-surface2 text-zinc-400 ring-line2"
                        }`}
                      >
                        <e.Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <a href={e.url} target="_blank" rel="noreferrer" className={`group block ${last ? "" : "pb-10"}`}>
                      <div className="flex flex-wrap items-baseline gap-x-3 pt-1.5">
                        <span className="ulink ulink-group font-600 text-white transition-colors group-hover:text-accent-200">{e.org}</span>
                        <span className="text-sm text-accent-300">{e.role}</span>
                        <span className="font-jetbrains text-xs text-zinc-500 md:hidden">{e.period}</span>
                      </div>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">{e.note}</p>
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="mx-auto max-w-5xl pb-24">
            <Heading id="tools">Tools</Heading>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {SKILLS.map((g) => (
                <div key={g.label} className="reveal grid gap-3 py-5 md:grid-cols-[8rem_1fr] md:gap-x-20">
                  <h3 className="pt-1.5 text-sm text-zinc-500 md:text-right">{g.label}</h3>
                  <div className="flex flex-wrap gap-x-5 gap-y-3">
                    {g.items.map((it) => (
                      <span key={it.name} className="group inline-flex items-center gap-2 py-1 text-[15px] text-zinc-300 transition-colors hover:text-white">
                        {it.icon ? (
                          <Icon src={it.icon} size="h-[18px] w-[18px] grayscale-[35%] transition group-hover:grayscale-0" />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                        )}
                        {it.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-5xl pb-12">
            <div className="reveal relative overflow-hidden rounded-2xl border border-accent-500/25 bg-gradient-to-br from-accent-500/[0.14] via-surface to-surface p-6 sm:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <h2 id="freelance" className="scroll-mt-24 text-2xl font-600 tracking-tight text-white">Need something built?</h2>
                  <p className="mt-3 leading-relaxed text-zinc-400">
                    I take small jobs with a fixed quote, usually done in 24 to 48 hours. Websites, bug fixes, Python or
                    JavaScript automation, AI integrations and data work. Tell me what you need in a couple of sentences
                    and I&apos;ll reply with a price and a date.
                  </p>
                </div>
                <a
                  href="mailto:pedrohsilva955@gmail.com?subject=Freelance%20job"
                  className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 text-sm font-500 text-zinc-950 hover:bg-zinc-200 md:self-center press"
                >
                  <HiOutlineEnvelope className="h-4 w-4" /> Ask for a quote
                </a>
              </div>
            </div>
          </section>

          <section id="contact" className="contact-aura relative isolate mx-auto max-w-5xl pt-12 pb-24 text-center sm:pb-32">
            <h2 className="reveal text-4xl font-700 tracking-tight text-white sm:text-5xl">Say hi 👋</h2>
            <p className="reveal mx-auto mt-5 max-w-md text-lg text-zinc-400">
              Whether it&apos;s a job, a freelance project, or just a good puzzle, send me a message.
            </p>
            <div className="reveal mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://discord.com/users/676156690395037713/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-accent-500 px-6 font-500 text-white hover:bg-accent-400 press"
              >
                <SiDiscord className="h-5 w-5" /> Message me on Discord
              </a>
              <a
                href="mailto:pedrohsilva955@gmail.com"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line2 px-6 font-500 text-zinc-300 hover:bg-white/5 hover:text-white press"
              >
                <HiOutlineEnvelope className="h-5 w-5" /> pedrohsilva955@gmail.com
              </a>
            </div>
            <p className="reveal mt-4 text-sm text-zinc-500">Discord is where I reply fastest.</p>
            <div className="reveal mt-7 flex items-center justify-center gap-1">
              {SOCIALS.map(({ name, url, Icon: SocialIcon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="icon-pop grid h-10 w-10 place-items-center rounded-full text-zinc-500 hover:bg-white/5 hover:text-white"
                >
                  <SocialIcon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </section>
        </main>

        <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-line py-8 text-sm text-zinc-500">
          <span>© {new Date().getFullYear()} Pedro Silva</span>
          <a
            href="https://ko-fi.com/zf4ke"
            target="_blank"
            rel="noreferrer"
            title="Only donate if you have a job and don't need the money!"
            className="group inline-flex items-center gap-1.5 rounded-full px-2 py-1 transition-colors hover:text-accent-300"
          >
            <span className="transition-transform duration-200 group-hover:scale-125">♡</span> donate
          </a>
        </footer>
      </div>

      <FloatingPlayer songs={songs} command={jukeboxCommand} />

      {selected && <ProjectModal p={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Home;
