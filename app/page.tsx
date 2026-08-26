import Image from "next/image";

type Sticker = {
  src: string;
  top: string;
  left: string;
  size: number;
  rotate: number;
  z?: number;
};

const introStickers: Sticker[] = [
  { src: "/images/img02.png", top: "6%", left: "4%", size: 88, rotate: -14 },
  { src: "/images/img05.png", top: "10%", left: "84%", size: 104, rotate: 10 },
  { src: "/images/img09.png", top: "62%", left: "2%", size: 96, rotate: 8 },
  { src: "/images/img11.png", top: "70%", left: "88%", size: 88, rotate: -8 },
  { src: "/images/17d9c9a079f653f640c6f5f05d8cb803.png", top: "78%", left: "20%", size: 76, rotate: 15 },
  { src: "/images/66a0fccb411d99cf2e020ba3393b65b9.png", top: "80%", left: "62%", size: 80, rotate: -10 },
  { src: "/images/9ebf30d1895d0f869e4a94cf491dfd16.png", top: "4%", left: "68%", size: 68, rotate: 20 },
  { src: "/images/e085759d01306468d67c32e846335660.png", top: "38%", left: "90%", size: 72, rotate: -12 },
];

const importantStickers: Sticker[] = [
  { src: "/images/img01.png", top: "4%", left: "88%", size: 104, rotate: 12 },
  { src: "/images/img03.png", top: "30%", left: "2%", size: 80, rotate: -10 },
  { src: "/images/img04.png", top: "55%", left: "92%", size: 88, rotate: -16 },
  { src: "/images/img06.png", top: "80%", left: "6%", size: 96, rotate: 14 },
  { src: "/images/img07.png", top: "88%", left: "80%", size: 80, rotate: -6 },
  { src: "/images/img08.png", top: "15%", left: "10%", size: 72, rotate: 20 },
  { src: "/images/img10.png", top: "45%", left: "85%", size: 76, rotate: -12 },
  { src: "/images/img12.png", top: "68%", left: "40%", size: 68, rotate: 6 },
  { src: "/images/img13.png", top: "5%", left: "60%", size: 80, rotate: -18 },
  { src: "/images/3216aa9de43baf898b2e1c33b215f153.png", top: "38%", left: "48%", size: 72, rotate: -14 },
  { src: "/images/7bfeb5e9cbbad5a715b927ecd8e3b7d9.png", top: "58%", left: "20%", size: 76, rotate: 10 },
  { src: "/images/a657a6c431d2523bdf34ac74b251277b.png", top: "92%", left: "48%", size: 80, rotate: 16 },
  { src: "/images/dc150b8f6c94888403b3bca6fa39f7fb.png", top: "22%", left: "78%", size: 68, rotate: -8 },
];

const nameLetters: { src: string; rotate: number }[] = [
  { src: "/images/letter-a.png", rotate: -6 },
  { src: "/images/letter-t.png", rotate: 4 },
  { src: "/images/letter-h.png", rotate: -3 },
  { src: "/images/letter-a.png", rotate: 7 },
  { src: "/images/letter-r.png", rotate: -5 },
  { src: "/images/letter-v.png", rotate: 5 },
  { src: "/images/letter-a.png", rotate: -4 },
];

// No "S" sticker was provided yet, so it renders as styled text.
const surnameLetters: { src: string; rotate: number }[] = [
  { src: "/images/letter-a.png", rotate: -5 },
  { src: "/images/letter-W.png", rotate: 6 },
  { src: "/images/letter-a.png", rotate: -4 },
  { src: "/images/letter-n-upper.png", rotate: 5 },
  { src: "/images/letter-t.png", rotate: -6 },
];

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" fill="#EA4335" />
      <path d="M4 6l8 6.5L20 6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 2C6.48 2 2 6.58 2 12.2c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.5v-1.75c-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.52-1.11-1.52-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.15-4.56-5.11 0-1.13.39-2.05 1.03-2.77-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.9-1.33 2.74-1.05 2.74-1.05.56 1.42.2 2.47.1 2.73.65.72 1.03 1.64 1.03 2.77 0 3.97-2.34 4.84-4.57 5.1.36.32.68.94.68 1.9v2.82c0 .28.18.61.69.5A10.02 10.02 0 0 0 22 12.2C22 6.58 17.52 2 12 2Z"
        fill="#181717"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <path
        d="M7.5 9.75h2.4V17h-2.4V9.75Zm1.2-3.85a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8ZM11.6 9.75h2.3v1h.03c.32-.58 1.1-1.2 2.27-1.2 2.43 0 2.88 1.55 2.88 3.56V17h-2.4v-3.44c0-.82-.02-1.87-1.15-1.87-1.16 0-1.33.88-1.33 1.8V17h-2.4V9.75Z"
        fill="#fff"
      />
    </svg>
  );
}

function LeetcodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M13.5 2.5 6.8 9.4a2.7 2.7 0 0 0 0 3.8l4.9 4.9a2.6 2.6 0 0 0 3.7 0l2-2a1.2 1.2 0 0 0-1.7-1.7l-2 2a.3.3 0 0 1-.4 0l-4.9-4.9a.3.3 0 0 1 0-.4l6.7-6.9a1.2 1.2 0 1 0-1.6-1.7Z"
        fill="#FFA116"
      />
      <path
        d="M9.9 14.1h7.4a1.2 1.2 0 1 1 0 2.4H9.9a1.2 1.2 0 1 1 0-2.4Z"
        fill="#181717"
      />
    </svg>
  );
}

function HuggingfaceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <circle cx="12" cy="12" r="10" fill="#FFD21E" />
      <circle cx="8.5" cy="11" r="1.3" fill="#181717" />
      <circle cx="15.5" cy="11" r="1.3" fill="#181717" />
      <path
        d="M7.5 14.5c1 1.3 2.6 2 4.5 2s3.5-.7 4.5-2"
        stroke="#181717"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function KaggleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#20BEFF" />
      <path
        d="M8 6.5v11M8 12.2l4.8-4.9M8 12.2l5.2 5.3"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function StickerField({ stickers }: { stickers: Sticker[] }) {
  return (
    <div className="absolute inset-0 hidden overflow-hidden sm:block">
      {stickers.map((s, i) => (
        <div
          key={i}
          className="sticker absolute drop-shadow-md"
          style={{
            top: s.top,
            left: s.left,
            width: `clamp(48px, ${s.size / 10}vw, ${s.size}px)`,
            height: `clamp(48px, ${s.size / 10}vw, ${s.size}px)`,
            ["--r" as string]: `${s.rotate}deg`,
            zIndex: s.z ?? 0,
          }}
        >
          <Image
            src={s.src}
            alt=""
            fill
            sizes="150px"
            className="object-contain"
          />
        </div>
      ))}
    </div>
  );
}

const skills = [
  { label: "Languages", value: "Python, Java, JavaScript, TypeScript, SQL, Bash, C/C++" },
  { label: "Frameworks", value: "Node.js, Flask, REST APIs, gRPC, WebSockets, TensorFlow, Scikit" },
  { label: "Tools", value: "Docker, Git, PostgreSQL, MongoDB, CI/CD" },
  { label: "Platforms", value: "Linux, Web, AWS, GCP, SAP" },
  { label: "Generative AI", value: "RAG, LLMs, LangChain, LlamaIndex, Vector Databases, MCP" },
];

const experience = [
  {
    company: "KPMG India",
    logo: "/images/kpmg-logo.png",
    role: "Analyst (Internship)",
    time: "Jan 2026 - Present",
    points: [
      "SAP SuccessFactors implementation for enterprise HR workflows.",
      "Built event-driven AI automation for multilingual HR documents across a 10k+ user system.",
      "Predictive analysis on HR data for workforce trends and reporting.",
    ],
  },
  {
    company: "Schbang",
    logo: "/images/schbang-logo.svg",
    role: "AI Engineer (Internship)",
    time: "May 2025 - Nov 2026",
    points: [
      "Architected an Agentic RAG platform on AWS centralizing 200+ brand assets, cutting onboarding time by 70%.",
      "Built Schbang Social, an internal reporting platform with automated backend pipelines.",
      "Integrated WhatsApp Meta Cloud API for CSAT automation across 1,000+ clients.",
      "Set up Docker + GitHub Actions CI/CD, reducing deployment time by ~40%.",
    ],
  },
];

const projects = [
  {
    name: "Luna AI - Agentic Chatbot",
    desc: "Production-ready agentic AI chatbot with tool-using agents, Graph-RAG memory, and Google ecosystem integrations, deployed on AWS EC2.",
  },
  {
    name: "Mauli - Maternal Healthcare App",
    desc: "Mobile healthcare solution for ANM/ASHA workers supporting pregnancy risk assessment and field-level decision support.",
  },
  {
    name: "Fraud Detection Intelligence System",
    desc: "Award-recognized fraud detection pipeline using FastAPI, Random Forest & XGBoost with explainable, rule-based fraud signals.",
  },
];

const awards = [
  "Winner of 15+ hackathons, exhibitions, and ideathons nationally.",
  "1st Rank - Research Paper Presentation, CSI-VSIT (Lifekey Connect).",
  "1st Rank - National Level Project Presentation & Exhibition.",
  "Technical Excellence Award 2026, SIES Graduate School of Technology.",
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-100">
      {/* ---- INTRO ---- */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
        <StickerField stickers={introStickers} />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-28 text-center sm:py-36">
          <p className="font-body text-sm tracking-[0.3em] text-zinc-500">
            hi stranger!
          </p>
          <h1 className="relative flex flex-col items-center gap-2">
            <span className="sr-only">Atharva sawant</span>
            <span
              aria-hidden="true"
              className="sticker absolute -top-5 -right-5 h-11 w-11 sm:-top-8 sm:-right-3 sm:h-16 sm:w-16"
              style={{ ["--r" as string]: "12deg" }}
            >
              <Image
                src="/images/e82f32463b44287128a70ed1ff126fa0.png"
                alt=""
                fill
                sizes="100px"
                className="object-contain drop-shadow-md"
              />
            </span>
            <span
              aria-hidden="true"
              className="flex flex-wrap items-center justify-center"
            >
              {nameLetters.map((l, i) => (
                <span
                  key={i}
                  className="sticker relative -mx-1 h-16 w-12 sm:h-28 sm:w-20"
                  style={{ ["--r" as string]: `${l.rotate}deg` }}
                >
                  <Image
                    src={l.src}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-contain drop-shadow-md"
                  />
                </span>
              ))}
            </span>
            <span
              aria-hidden="true"
              className="relative flex flex-wrap items-center justify-center"
            >
              <span
                className="sticker-flip absolute -top-3 -left-5 h-8 w-8 sm:-top-5 sm:-left-6 sm:h-11 sm:w-11"
                style={{ ["--r" as string]: "12deg" }}
              >
                <Image
                  src="/images/e82f32463b44287128a70ed1ff126fa0.png"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain drop-shadow-md"
                />
              </span>
              <span
                className="sticker relative -mx-1 h-14 w-10 sm:h-20 sm:w-14"
                style={{ ["--r" as string]: "-5deg" }}
              >
                <Image
                  src="/images/letter-s.png"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain drop-shadow-md"
                />
              </span>
              {surnameLetters.map((l, i) => (
                <span
                  key={i}
                  className="sticker relative -mx-1 h-14 w-10 sm:h-20 sm:w-14"
                  style={{ ["--r" as string]: `${l.rotate}deg` }}
                >
                  <Image
                    src={l.src}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-contain drop-shadow-md"
                  />
                </span>
              ))}
            </span>
          </h1>
          <p className="font-body max-w-xl text-lg leading-8 text-zinc-600 sm:text-xl">
            AI Engineer &amp; Full-Stack Developer building agentic AI systems,
            RAG platforms, and production-grade web applications.
          </p>
          <div className="font-body flex flex-wrap items-center justify-center gap-3 pt-2 text-sm text-zinc-600">
            <a
              href="mailto:satharva2004@gmail.com"
              className="flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <MailIcon />
              satharva2004@gmail.com
            </a>
            <a
              href="https://github.com/Satharva2004"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <GithubIcon />
              github.com/Satharva2004
            </a>
            <a
              href="https://linkedin.com/in/atharvasawant0804"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <LinkedinIcon />
              atharvasawant0804
            </a>
            <a
              href="https://leetcode.com/Atharva_Sawant"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <LeetcodeIcon />
              Atharva_Sawant
            </a>
            <a
              href="https://huggingface.co/atharvasawant99"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <HuggingfaceIcon />
              atharvasawant99
            </a>
            <a
              href="https://www.kaggle.com/atharvasawant69"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <KaggleIcon />
              atharvasawant69
            </a>
          </div>
        </div>
      </section>

      {/* ---- WHAT'S IMPORTANT ---- */}
      <section className="relative overflow-hidden bg-zinc-100">
        <StickerField stickers={importantStickers} />
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-24 sm:py-32">
          <h2 className="font-display text-center text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            What&apos;s Important
          </h2>
          <p className="font-body mx-auto mt-3 max-w-md text-center text-zinc-500">
            A quick look at what I know, what I&apos;ve built, and what I&apos;ve been recognized for.
          </p>

          {/* Skills */}
          <div className="mt-16 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <h3 className="font-display text-xl font-semibold text-zinc-900">Skills</h3>
            <dl className="font-body mt-4 space-y-3">
              {skills.map((s) => (
                <div key={s.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="w-40 shrink-0 font-medium text-zinc-900">{s.label}</dt>
                  <dd className="text-zinc-600">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Experience */}
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <h3 className="font-display text-xl font-semibold text-zinc-900">Experience</h3>
            <div className="font-body mt-4 space-y-8">
              {experience.map((e) => (
                <div key={e.company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="flex items-center gap-2 font-medium text-zinc-900">
                      <Image
                        src={e.logo}
                        alt={`${e.company} logo`}
                        width={28}
                        height={28}
                        className="h-6 w-6 shrink-0 object-contain"
                      />
                      {e.role} · {e.company}
                    </p>
                    <p className="text-sm text-zinc-500">{e.time}</p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-600">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <h3 className="font-display text-xl font-semibold text-zinc-900">Projects</h3>
            <div className="font-body mt-4 space-y-6">
              {projects.map((p) => (
                <div key={p.name}>
                  <p className="font-medium text-zinc-900">{p.name}</p>
                  <p className="mt-1 text-zinc-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <h3 className="font-display text-xl font-semibold text-zinc-900">
              Honors &amp; Awards
            </h3>
            <ul className="font-body mt-4 list-disc space-y-2 pl-5 text-zinc-600">
              {awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="font-body border-t border-zinc-200 bg-white py-8 text-center text-sm text-zinc-400">
        Built with Next.js — Atharva Sawant, {new Date().getFullYear()}
      </footer>
    </div>
  );
}
