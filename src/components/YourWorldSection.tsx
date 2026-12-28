import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, MessageSquare, RefreshCw } from 'lucide-react';
import { WorldGlobe } from './WorldGlobe';

const PHASES = [
  { title: 'Getting today’s picks ready', sub: 'This takes about a minute.', ms: 1700, working: true },
  { title: 'Reading your memories', sub: 'memories', ms: 2800, working: true },
  { title: 'Searching the web for you', sub: 'Looking up what matters to you', ms: 2800, working: true },
  { title: 'Writing up what I found', sub: 'Almost there.', ms: 1600, working: true },
  {
    title: 'Three things for you today',
    sub: 'Picked from your memories, found on the web today.',
    ms: 9000,
    working: false,
  },
];

const FINAL_PHASE = PHASES.length - 1;

const PICKS = [
  { title: 'From your work', point: 'What changed in your field today, and what it means for you.' },
  { title: 'Something you follow', point: 'The one update worth your time, in a single clear line.' },
  { title: 'For your goals', point: 'A find from the web that moves something you care about forward.' },
];

const WORLD_BULLETS = [
  'Picked from your memories, found on the web today.',
  'Three short labels and one clear summary. Never random news.',
  'Tap one, and talk about it with Arial.',
];

function SkeletonBar({ w }: { w: string }) {
  return <span className="block h-2.5 rounded-full bg-white/[0.07]" style={{ width: w }} />;
}

function YourWorldCard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const workingRef = useRef(true);
  const [phaseIdx, setPhaseIdx] = useState(FINAL_PHASE);
  const [memCount, setMemCount] = useState(0);
  const [dateStr, setDateStr] = useState('');
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setDateStr(
      new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })
    );
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setAnimated(true);
    setPhaseIdx(0);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    if (wrapRef.current) observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animated || !visible) return;
    const timer = setTimeout(() => setPhaseIdx((i) => (i + 1) % PHASES.length), PHASES[phaseIdx].ms);
    return () => clearTimeout(timer);
  }, [animated, visible, phaseIdx]);

  useEffect(() => {
    if (phaseIdx !== 1) {
      if (phaseIdx === 0) setMemCount(0);
      return;
    }
    const interval = setInterval(() => setMemCount((c) => Math.min(12, c + 1)), 210);
    return () => clearInterval(interval);
  }, [phaseIdx]);

  const phase = PHASES[phaseIdx];
  workingRef.current = phase.working;
  const subText =
    phase.sub === 'memories'
      ? memCount > 1
        ? `${memCount} memories so far`
        : 'This takes about a minute.'
      : phase.sub;
  const isFinal = phaseIdx === FINAL_PHASE;

  return (
    <div ref={wrapRef} className="relative">
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-cyan-400/[0.10] blur-[70px]" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#04080b] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)]">
        <header className="flex items-center gap-2 px-5 pt-4">
          <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-[#00e5ff]">
            Your world
          </h3>
          <span className="ml-auto grid h-7 w-7 place-items-center rounded-md text-white/35">
            <RefreshCw
              className={`h-3.5 w-3.5 ${
                phase.working && animated ? 'animate-spin [animation-duration:2.4s]' : ''
              }`}
            />
          </span>
        </header>

        <WorldGlobe workingRef={workingRef} className="mx-auto h-[230px] w-full md:h-[260px]" />

        <div className="px-5 pb-3" aria-live="off">
          <p className="h-5 text-[12.5px] leading-5 text-white/45">{dateStr}</p>
          <p className="flex items-center gap-2.5 text-[17px] font-semibold leading-7 tracking-[-0.01em] text-white/95">
            <span className="min-w-0 truncate">{phase.title}</span>
            {phase.working && (
              <span className="flex gap-1" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <i
                    key={i}
                    className="yw-dot h-1 w-1 rounded-full bg-[#00e5ff]/80"
                    style={{ animationDelay: `${i * 0.18}s` }}
                  />
                ))}
              </span>
            )}
          </p>
          <p className="mt-0.5 h-[18px] truncate text-[12.5px] leading-[18px] text-white/50">{subText}</p>
        </div>

        <div className="min-h-[300px] px-5 pb-5">
          {isFinal ? (
            <>
              <ul className="flex flex-col gap-2.5">
                {PICKS.map((item, idx) => (
                  <motion.li
                    key={`${item.title}-${phaseIdx}`}
                    initial={animated ? { opacity: 0, y: 8 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.45 }}
                    className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] py-3 pl-4 pr-10"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-0 top-3 w-[2px] rounded-full bg-[#00e5ff]/70"
                    />
                    <span className="block text-[14px] font-semibold leading-5 text-white/95">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[13px] leading-[19px] text-white/60">
                      {item.point}
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="absolute right-3 top-3 h-3.5 w-3.5 text-white/25"
                    />
                  </motion.li>
                ))}
              </ul>
              <p className="mt-3 flex items-center gap-1.5 text-[11.5px] leading-5 text-white/35">
                <MessageSquare className="h-3 w-3" /> Tap one to talk about it
              </p>
              <motion.div
                key={`sum-${phaseIdx}`}
                initial={animated ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-4 border-t border-white/[0.07] pt-3.5"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#00e5ff]/85">
                  Today’s summary
                </p>
                <p className="mt-1.5 text-[13px] leading-[20px] text-white/70">
                  A short note on what I looked for, what the web showed, and one useful thing to do next.
                </p>
              </motion.div>
            </>
          ) : (
            <ul className="flex flex-col gap-2.5" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <li
                  key={i}
                  className="flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] py-3.5 pl-4 pr-6"
                >
                  <SkeletonBar w={`${46 - i * 6}%`} />
                  <SkeletonBar w={`${88 - i * 9}%`} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function YourWorldSection() {
  return (
    <div className="relative z-10 px-4 py-20 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.45em' }}
            viewport={{ once: true }}
            className="mb-6 block text-[10px] font-medium uppercase text-cyan-400 md:text-xs"
          >
            Your World
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="mb-6 text-3xl font-medium tracking-tight text-white md:text-5xl"
          >
            Three things for you, every day.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="mb-8 text-base font-light leading-relaxed text-gray-400 md:text-lg"
          >
            Once a day, Arial reads what it remembers about you, searches the web for the things you care about, and leaves you three short picks with a summary.
          </motion.p>
          <ul className="space-y-4">
            {WORLD_BULLETS.map((text, idx) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
                className="flex items-start gap-3.5"
              >
                <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span className="text-[14px] font-light leading-relaxed text-gray-300 md:text-[15px]">
                  {text}
                </span>
              </motion.li>
            ))}
          </ul>
          <p className="mt-7 text-[12px] leading-relaxed text-white/35">
            Runs on your AI engine: Arial Remote, or your own API key with web search.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mx-auto w-full max-w-[460px]"
        >
          <YourWorldCard />
        </motion.div>
      </div>
    </div>
  );
}
