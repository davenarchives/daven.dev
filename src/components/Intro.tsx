"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Code2, Layers, MapPin, Monitor, PencilLine, Server, Smartphone, Sparkles, Terminal } from "lucide-react";
import { Github01Icon, Facebook02Icon, Linkedin02Icon, MailAtSign01Icon, Csv02Icon } from "hugeicons-react";

const PILL_TONES = {
  sky: {
    pill: "bg-sky-100/90 text-sky-900",
    icon: "text-sky-600",
  },
  violet: {
    pill: "bg-violet-100/90 text-violet-900",
    icon: "text-violet-600",
  },
  mint: {
    pill: "bg-emerald-100/90 text-emerald-900",
    icon: "text-emerald-600",
  },
  amber: {
    pill: "bg-amber-100/90 text-amber-900",
    icon: "text-amber-600",
  },
  rose: {
    pill: "bg-rose-100/90 text-rose-900",
    icon: "text-rose-600",
  },
  peach: {
    pill: "bg-orange-100/90 text-orange-900",
    icon: "text-orange-600",
  },
} as const;

type PillTone = keyof typeof PILL_TONES;

function BioPill({
  icon,
  tone,
  children,
}: {
  icon: React.ReactNode;
  tone: PillTone;
  children: React.ReactNode;
}) {
  const styles = PILL_TONES[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-[2px] rounded-full text-[14px] sm:text-[15.5px] font-medium leading-snug align-baseline whitespace-nowrap transition-colors ${styles.pill}`}
    >
      <span className={`flex items-center ${styles.icon}`}>{icon}</span>
      <span>{children}</span>
    </span>
  );
}

function GeminiIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <defs>
        <linearGradient id="gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1BA1E3" />
          <stop offset="50%" stopColor="#5489D6" />
          <stop offset="85%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gemini-grad)"
        d="M12 2C12 7.523 16.477 12 22 12C16.477 12 12 16.477 12 22C12 16.477 7.523 12 2 12C7.523 12 12 7.523 12 2Z"
      />
    </svg>
  );
}

function ChatGPTIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#10A37F]" aria-hidden="true">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
    </svg>
  );
}

function ClaudeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-[#D97757]" fill="none" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
      <line x1="12" y1="2.5" x2="12" y2="21.5" />
      <line x1="3.8" y1="7.2" x2="20.2" y2="16.8" />
      <line x1="20.2" y1="7.2" x2="3.8" y2="16.8" />
      <line x1="7.2" y1="3.8" x2="16.8" y2="20.2" />
      <line x1="16.8" y1="3.8" x2="7.2" y2="20.2" />
      <line x1="2.5" y1="12" x2="21.5" y2="12" />
    </svg>
  );
}

function AiToolStack() {
  const tools = [
    { name: "Gemini", icon: <GeminiIcon />, tilt: "-rotate-6", bg: "bg-sky-100/90" },
    { name: "ChatGPT", icon: <ChatGPTIcon />, tilt: "rotate-3 -ml-1.5", bg: "bg-emerald-100/90" },
    { name: "Claude", icon: <ClaudeIcon />, tilt: "-rotate-3 -ml-1.5", bg: "bg-orange-100/90" },
  ];

  return (
    <span className="inline-flex items-center align-middle mx-0.5">
      {tools.map((tool) => (
        <span
          key={tool.name}
          title={tool.name}
          aria-label={tool.name}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${tool.tilt} ${tool.bg}`}
        >
          {tool.icon}
        </span>
      ))}
    </span>
  );
}

function SocialLink({
  href,
  label,
  colorClass,
  children,
}: {
  href: string;
  label: string;
  colorClass: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex h-[32px] w-[32px] items-center justify-center transition-transform hover:-translate-y-1 ${colorClass}`}
    >
      <span className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 scale-95 rounded-md bg-sky-300 px-4 py-2 text-base font-medium text-white opacity-0 shadow-lg transition-all duration-150 group-hover:scale-100 group-hover:opacity-100 dark:bg-violet-400">
        {label}
        <span className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-sky-300 dark:bg-violet-400" />
      </span>
      {children}
    </a>
  );
}

export function Intro() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 300 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  function handleMouseMove(event: React.MouseEvent<HTMLSpanElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  return (
    <section id="intro" className="w-full max-w-[620px] relative flex flex-col text-left px-1 sm:px-4 lg:px-0">
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="w-full flex flex-col items-center lg:items-start text-center lg:text-left"
      >
        <h1 className="font-[family-name:var(--font-geist-mono)] text-[24px] sm:text-[34px] lg:text-[40px] font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.15] mb-2">
          Daven Austhine Sumagang
        </h1>

        <div className="flex items-center justify-center lg:justify-start gap-1.5 mb-5 sm:mb-6 text-zinc-500 dark:text-zinc-400">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-rose-400 dark:text-[#FFB3BA]" />
          <p className="font-mono text-[11px] sm:text-[12px] uppercase tracking-widest mt-0.5">
            Cagayan de Oro, Philippines · USTP
          </p>
        </div>

        <div className="w-full text-left space-y-4 text-[15.5px] sm:text-[17px] lg:text-[18px] leading-[1.9] sm:leading-[1.95] text-zinc-600 dark:text-zinc-300 mb-6 sm:mb-7">
          <p>
            I&apos;m a <BioPill tone="sky" icon={<Code2 className="w-3.5 h-3.5" />}>full-stack</BioPill> &amp;{" "}
            <BioPill tone="violet" icon={<Sparkles className="w-3.5 h-3.5" />}>UI/UX</BioPill> developer. I design and build{" "}
            <BioPill tone="mint" icon={<Monitor className="w-3.5 h-3.5" />}>web</BioPill>,{" "}
            <BioPill tone="peach" icon={<Smartphone className="w-3.5 h-3.5" />}>mobile apps</BioPill>, and{" "}
            <BioPill tone="amber" icon={<Terminal className="w-3.5 h-3.5" />}>developer tools</BioPill> using{" "}
            <AiToolStack /> while{" "}
            <span
              className="group relative inline-block cursor-crosshair font-semibold text-violet-500 dark:text-[#c4b5fd] transition-colors"
              onMouseMove={handleMouseMove}
            >
              vibing with code
              <motion.img
                src="/assets/gifs/cattyping.gif"
                alt="typing cat"
                style={{
                  x: springX,
                  y: springY,
                  translateX: "-50%",
                  translateY: "calc(-100% + 6px)",
                }}
                className="pointer-events-none absolute left-0 top-0 z-50 w-[68px] [image-rendering:pixelated] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </span>
            .
          </p>

          <p>
            I care about <BioPill tone="violet" icon={<Layers className="w-3.5 h-3.5" />}>clean interfaces</BioPill> and{" "}
            <BioPill tone="mint" icon={<Server className="w-3.5 h-3.5" />}>reliable systems</BioPill>, and I enjoy turning{" "}
            <BioPill tone="rose" icon={<PencilLine className="w-3.5 h-3.5" />}>early concepts</BioPill> into software people genuinely use.
          </p>
        </div>

        <div className="w-full flex gap-[16px] justify-start items-center">
          <SocialLink href="https://github.com/davenarchives" label="GitHub" colorClass="text-zinc-900 dark:text-zinc-100">
            <Github01Icon className="w-[28px] h-[28px]" />
          </SocialLink>
          <SocialLink href="https://www.facebook.com/daven2004" label="Facebook" colorClass="text-blue-600 dark:text-blue-400">
            <Facebook02Icon className="w-[28px] h-[28px]" />
          </SocialLink>
          <SocialLink href="https://www.linkedin.com/in/daven-austhine-sumagang-368817339/" label="LinkedIn" colorClass="text-sky-600 dark:text-sky-300">
            <Linkedin02Icon className="w-[28px] h-[28px]" />
          </SocialLink>
          <SocialLink href="mailto:sumagang.austhine@gmail.com" label="Email" colorClass="text-orange-600 dark:text-orange-300">
            <MailAtSign01Icon className="w-[28px] h-[28px]" />
          </SocialLink>
          <SocialLink href="/assets/docs/resume.pdf" label="Resume" colorClass="text-rose-600 dark:text-rose-300">
            <Csv02Icon className="w-[28px] h-[28px]" />
          </SocialLink>
        </div>
      </motion.div>
    </section>
  );
}
