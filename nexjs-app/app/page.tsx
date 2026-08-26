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
  { src: "/images/img02.png", top: "6%", left: "4%", size: 110, rotate: -14 },
  { src: "/images/img05.png", top: "10%", left: "84%", size: 130, rotate: 10 },
  { src: "/images/img09.png", top: "62%", left: "2%", size: 120, rotate: 8 },
  { src: "/images/img11.png", top: "70%", left: "88%", size: 110, rotate: -8 },
  { src: "/images/17d9c9a079f653f640c6f5f05d8cb803.png", top: "78%", left: "20%", size: 95, rotate: 15 },
  { src: "/images/66a0fccb411d99cf2e020ba3393b65b9.png", top: "80%", left: "62%", size: 100, rotate: -10 },
  { src: "/images/9ebf30d1895d0f869e4a94cf491dfd16.png", top: "4%", left: "68%", size: 85, rotate: 20 },
  { src: "/images/e085759d01306468d67c32e846335660.png", top: "38%", left: "90%", size: 90, rotate: -12 },
];

const importantStickers: Sticker[] = [
  { src: "/images/img01.png", top: "4%", left: "88%", size: 130, rotate: 12 },
  { src: "/images/img03.png", top: "30%", left: "2%", size: 100, rotate: -10 },
  { src: "/images/img04.png", top: "55%", left: "92%", size: 110, rotate: -16 },
  { src: "/images/img06.png", top: "80%", left: "6%", size: 120, rotate: 14 },
  { src: "/images/img07.png", top: "88%", left: "80%", size: 100, rotate: -6 },
  { src: "/images/img08.png", top: "15%", left: "10%", size: 90, rotate: 20 },
  { src: "/images/img10.png", top: "45%", left: "85%", size: 95, rotate: -12 },
  { src: "/images/img12.png", top: "68%", left: "40%", size: 85, rotate: 6 },
  { src: "/images/img13.png", top: "5%", left: "60%", size: 100, rotate: -18 },
  { src: "/images/3216aa9de43baf898b2e1c33b215f153.png", top: "38%", left: "48%", size: 90, rotate: -14 },
  { src: "/images/7bfeb5e9cbbad5a715b927ecd8e3b7d9.png", top: "58%", left: "20%", size: 95, rotate: 10 },
  { src: "/images/a657a6c431d2523bdf34ac74b251277b.png", top: "92%", left: "48%", size: 100, rotate: 16 },
  { src: "/images/dc150b8f6c94888403b3bca6fa39f7fb.png", top: "22%", left: "78%", size: 85, rotate: -8 },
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

function StickerField({ stickers }: { stickers: Sticker[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stickers.map((s, i) => (
        <div
          key={i}
          className="absolute drop-shadow-lg"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            transform: `rotate(${s.rotate}deg)`,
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
          <p className="font-body text-sm uppercase tracking-[0.3em] text-zinc-500">
            Hi stranger!
          </p>
          <h1 className="relative flex flex-col items-center gap-2">
            <span className="sr-only">Atharva sawant</span>
            <span
              aria-hidden="true"
              className="absolute -top-6 -right-6 h-14 w-14 sm:-top-10 sm:-right-4 sm:h-20 sm:w-20"
              style={{ transform: "rotate(12deg)" }}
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
                  className="relative -mx-1 h-20 w-16 sm:h-32 sm:w-24"
                  style={{ transform: `rotate(${l.rotate}deg)` }}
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
                className="absolute -top-4 -left-6 h-10 w-10 sm:-top-6 sm:-left-8 sm:h-14 sm:w-14"
                style={{ transform: "rotate(12deg) scaleX(-1)" }}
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
                className="relative -mx-1 h-16 w-12 sm:h-24 sm:w-16"
                style={{ transform: "rotate(-5deg)" }}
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
                  className="relative -mx-1 h-16 w-12 sm:h-24 sm:w-16"
                  style={{ transform: `rotate(${l.rotate}deg)` }}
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
          <div className="font-body flex flex-wrap items-center justify-center gap-4 pt-2 text-sm text-zinc-500">
            <a
              href="mailto:satharva2004@gmail.com"
              className="rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              satharva2004@gmail.com
            </a>
            <a
              href="https://github.com/Satharva2004"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              github.com/Satharva2004
            </a>
            <a
              href="https://linkedin.com/in/atharvasawant0804"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              atharvasawant0804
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
                    <p className="font-medium text-zinc-900">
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
