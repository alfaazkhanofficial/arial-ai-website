import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Cpu, Download, Mic, Sparkles } from 'lucide-react';
import { HER_LOOKS, HerStage } from '../components/HerStage';
import { SmartImage, getResponsiveImage } from '../components/SmartImage';
import { PushToTalkSection } from '../components/PushToTalkSection';
import { YourWorldSection } from '../components/YourWorldSection';
import { PricingSection } from '../components/PricingSection';
import { FaqSection } from '../components/FaqSection';
import { SpaceBackground } from '../components/SpaceBackground';
import { useLatestVersion } from '../lib/useLatestRelease';

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    let io: IntersectionObserver | undefined;
    if (sectionRef.current && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
        threshold: 0.12,
      });
      io.observe(sectionRef.current);
    }
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      io?.disconnect();
    };
  }, []);

  const playing = inView && tabVisible;

  return (
    <section
      ref={sectionRef}
      aria-label="Hero Introduction"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pt-[72px] pb-10 md:pt-[84px] [--stage-h:clamp(230px,min(40svh,calc(100svh_-_420px)),420px)] sm:[--stage-h:clamp(250px,min(50svh,calc(100svh_-_360px)),660px)] lg:[--stage-h:clamp(340px,min(68svh,44vw),700px)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-black/10" />
      <div className="flex w-full flex-col items-center lg:mx-auto lg:max-w-[1128px] lg:flex-row-reverse lg:px-6">
        <div
          className="relative w-full shrink-0 lg:top-[calc(var(--stage-h)*-0.06)] lg:w-[40%]"
          style={{ height: 'var(--stage-h)' }}
        >
          <HerStage look={HER_LOOKS[0].id} playing={playing} />
        </div>

        <div className="container relative z-10 mx-auto max-w-6xl px-4 text-center lg:mx-0 lg:w-[60%] lg:max-w-none lg:shrink-0 lg:pl-8 lg:pr-0 lg:text-left">
          <h1
            className="hero-rise mx-auto mb-4 pb-[0.12em] text-[min(9.6vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white sm:to-white/55 sm:text-[clamp(2rem,min(5.2vw,7.6vh),4.25rem)] sm:leading-[1.05] md:mb-5 lg:mx-0 lg:mb-6 lg:text-[clamp(2.4rem,min(5.4vw,7.4vh),3.875rem)]"
            style={{ animationDelay: '0.1s' }}
          >
            It&apos;s an <br className="hidden lg:block" />
            <span className="bg-clip-text bg-gradient-to-r from-[#effdff] via-[#a6ecf5] to-[#58cfe0]">
              emotional <br className="sm:hidden" />
              character
            </span>
            <br className="hidden sm:block" /> that lives <br className="sm:hidden" />
            inside <br className="hidden lg:block" />
            the system.
          </h1>

          <p
            className="hero-rise mx-auto mb-6 text-base leading-relaxed text-[#a1a1a6] md:mb-8 md:text-lg lg:mx-0 lg:mb-9 lg:text-[1.2rem]"
            style={{ animationDelay: '0.22s' }}
          >
            It talks. It remembers you. <br className="sm:hidden" />
            It helps around your PC.
          </p>

          <div
            className="hero-rise flex items-center justify-center lg:justify-start"
            style={{ animationDelay: '0.32s' }}
          >
            <Link
              to="/download"
              className="btn-pill btn-pill-primary group !min-h-[60px] w-full !text-[17px] sm:w-72"
            >
              Download for Windows
              <Download className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>
          </div>

          <p
            className="hero-appear mt-5 text-[12px] leading-relaxed text-white/40"
            style={{ animationDelay: '0.5s' }}
          >
            Free to download. <br className="sm:hidden" />100% free &amp; open for Windows 10 &amp; 11.
          </p>
        </div>
      </div>
    </section>
  );
}

const INTERFACE_IMG = {
  src: '/arial-interface-real.jpg',
  alt: 'Arial AI Gen 1 interface: Your World on the left, Memory, Skills, Character, Setting and Agent Hub wired to the character in the center, Visual Hub below and Voice & Notes on the right',
};

const CORE_IMG = {
  src: '/arial-core-2026-11.png',
  alt: 'Arial AI core: the character made of light, speaking, with Memory, Skills, Character and Setting wired into her card',
};

const MOBILE_IMG = {
  src: '/arial-remote-real.png',
  alt: 'Arial Remote mobile interface — Memory, Character, Settings, Message, To-Do List and Notes',
  sizes: '(min-width: 1280px) 290px, (min-width: 1024px) 270px, 250px',
};

const pseudoRandom = (a: number, b: number) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

function TwinkleStars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.2, 1] }}
          transition={{
            duration: pseudoRandom(i, 1) * 3 + 2,
            repeat: Infinity,
            delay: pseudoRandom(i, 2) * 5,
          }}
          className="absolute w-0.5 h-0.5 bg-white rounded-full"
          style={{ top: `${pseudoRandom(i, 3) * 100}%`, left: `${pseudoRandom(i, 4) * 100}%` }}
        />
      ))}
    </div>
  );
}

function InterfaceShowcase() {
  const latestVersion = useLatestVersion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'center center'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const scale = useTransform(smooth, [0, 1], [0.9, 1]);
  const y = useTransform(smooth, [0, 1], [40, 0]);
  const glowOpacity = useTransform(smooth, [0, 1], [0.05, 0.22]);
  const resp = getResponsiveImage(INTERFACE_IMG.src);

  return (
    <div ref={wrapRef} className="relative z-10 px-4 pt-12 md:pt-16">
      <motion.div style={{ scale, y }} className="relative mx-auto w-full max-w-6xl">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[#5fd0e0] blur-[80px]"
          style={{ opacity: glowOpacity }}
        />
        <div className="relative aspect-[1919/1030] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a12] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)]">
          <picture className="contents">
            {resp && (
              <source
                type="image/webp"
                srcSet={resp.srcSet}
                sizes="(min-width: 1184px) 1152px, calc(100vw - 32px)"
              />
            )}
            <img
              src={INTERFACE_IMG.src}
              alt={INTERFACE_IMG.alt}
              width={resp?.width}
              height={resp?.height}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
          </picture>
        </div>
      </motion.div>
      <p className="mx-auto mt-6 max-w-md px-4 text-center text-[11px] font-medium tracking-wide text-gray-500 md:text-[12px]">
        A real screenshot from Arial {latestVersion} (Gen 1). Choose your character and her look inside the app.
      </p>
    </div>
  );
}

const SVG_PROPS = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const PcSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" {...props}>
    <rect x="9" y="11" width="30" height="20" rx="2.5" {...SVG_PROPS} />
    <path d="M5 34.5h38l1.3 2.3a.8.8 0 0 1-.7 1.2H4.4a.8.8 0 0 1-.7-1.2Z" {...SVG_PROPS} />
    <circle cx="39" cy="11" r="2.6" className="fill-emerald-400 animate-pulse" stroke="#05080c" strokeWidth="1.6" />
  </svg>
);

const PhoneSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" {...props}>
    <rect x="15" y="5" width="18" height="38" rx="4.5" {...SVG_PROPS} />
    <path d="M22 9h4" {...SVG_PROPS} />
    <path d="M20 22v4M22.67 20v8M25.33 21.5v5M28 23v2" {...SVG_PROPS} />
  </svg>
);

const EarbudSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" {...props}>
    <g transform="rotate(-14 24 24)">
      <path d="M33 14V38a2.75 2.75 0 0 1-5.5 0V22.3A9 9 0 1 1 33 14Z" {...SVG_PROPS} />
      <ellipse cx="17.6" cy="13.5" rx="1.5" ry="2.8" {...SVG_PROPS} />
    </g>
  </svg>
);

function FlowDot({ reverse = false, delay = 0 }: { reverse?: boolean; delay?: number }) {
  const reduced = useReducedMotion();
  const path = reverse ? ['100%', '85%', '15%', '0%'] : ['0%', '15%', '85%', '100%'];
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute top-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full ${
        reverse ? 'bg-white' : 'bg-cyan-300'
      } shadow-[0_0_10px_2px_rgba(34,211,238,0.55)]`}
      style={{ left: path[0], opacity: 0 }}
      animate={reduced ? { opacity: 0 } : { left: path, opacity: [0, 1, 1, 0] }}
      transition={
        reduced ? { duration: 0 } : { duration: 2.6, times: [0, 0.15, 0.85, 1], ease: 'linear', repeat: Infinity, delay }
      }
    />
  );
}

function FlowLine({ dashed = false }: { dashed?: boolean }) {
  return (
    <span aria-hidden="true" className="relative mx-2 sm:mx-3 h-0">
      <span className={`absolute inset-x-0 top-0 border-t border-cyan-300/35 ${dashed ? 'border-dashed' : ''}`} />
      <FlowDot />
      <FlowDot reverse delay={1.3} />
    </span>
  );
}

const REMOTE_STEPS = [
  'Download Arial on your PC and sign in',
  'Open Settings → Arial Remote',
  'Scan the QR code with your phone',
];

function ArialRemoteSection() {
  useReducedMotion();
  return (
    <div id="mobile" className="relative z-10 py-20 md:py-28 px-4">
      <div className="max-w-6xl mx-auto flex flex-col gap-12 lg:grid lg:grid-cols-2 lg:gap-14 xl:gap-20 lg:items-center">
        <div className="contents lg:block lg:order-2">
          <div className="order-1 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            <motion.span
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              whileInView={{ opacity: 1, letterSpacing: '0.45em' }}
              viewport={{ once: true }}
              className="text-[10px] md:text-xs font-medium text-cyan-400 uppercase mb-6 block"
            >
              Arial Remote
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="text-3xl md:text-5xl font-medium text-white mb-6 tracking-tight"
            >
              Arial, in your pocket.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="text-gray-400 text-base md:text-lg font-light leading-relaxed"
            >
              Step out, pop in your earbuds, and keep the conversation going. Call Arial from your phone — the same character, the same voice, while your PC is on.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="order-3 w-full max-w-xl mx-auto lg:mx-0 lg:mt-10"
          >
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm">
              <div className="px-5 sm:px-8 pt-7 pb-6">
                <div
                  role="group"
                  aria-label="Arial runs on your PC at home; you call it from your phone and talk through your earbud, anywhere."
                  className="grid grid-cols-[auto_1.7fr_auto_0.8fr_auto] items-center gap-y-3"
                >
                  <span
                    role="img"
                    aria-label="Your PC"
                    className="justify-self-center text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                  >
                    <PcSvg aria-hidden="true" className="block w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16" />
                  </span>
                  <FlowLine dashed />
                  <span
                    role="img"
                    aria-label="Your phone"
                    className="justify-self-center text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                  >
                    <PhoneSvg aria-hidden="true" className="block w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16" />
                  </span>
                  <FlowLine />
                  <span
                    role="img"
                    aria-label="Your earbud"
                    className="justify-self-center text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                  >
                    <EarbudSvg aria-hidden="true" className="block w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16" />
                  </span>
                  <span className="col-start-1 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gray-400">
                    At home
                  </span>
                  <span className="col-start-3 col-span-3 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gray-400">
                    Anywhere
                  </span>
                </div>
              </div>

              <div className="border-t border-white/[0.06] px-5 sm:px-8 py-5">
                <p className="text-white text-[14px] font-semibold tracking-tight mb-3">How to get it</p>
                <ol className="space-y-2.5">
                  {REMOTE_STEPS.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="shrink-0 mt-[1px] w-5 h-5 rounded-full border border-cyan-400/30 text-cyan-300 text-[11px] flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="text-gray-300 text-[13.5px] font-light leading-snug">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="mt-4 text-center lg:text-left text-gray-500 text-[12px] leading-relaxed">
              Works while your PC is on and Arial is open, signed in to the same account. Keep the call screen open on your phone.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="order-2 lg:order-1 relative flex justify-center"
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] md:w-[560px] md:h-[560px] rounded-full blur-[90px] pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(34, 211, 238, 0.18) 0%, rgba(34, 211, 238, 0) 70%)',
            }}
          />
          <div aria-hidden="true" className="hidden sm:block absolute inset-0 pointer-events-none">
            {[420, 580].map((size) => (
              <span
                key={size}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.07]"
                style={{ width: size, height: size }}
              />
            ))}
          </div>
          <figure className="relative w-[250px] lg:w-[270px] xl:w-[290px]">
            <div className="rounded-[2.3rem] border border-white/[0.12] bg-[#0a0a12] p-[6px] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)] ring-1 ring-inset ring-white/[0.04]">
              <div className="relative overflow-hidden rounded-[1.95rem] bg-black aspect-[390/844]">
                <SmartImage
                  src={MOBILE_IMG.src}
                  alt={MOBILE_IMG.alt}
                  sizes={MOBILE_IMG.sizes}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-5 text-center">
              <p className="text-white text-[13px] font-semibold tracking-tight mb-0.5">
                Call your character
              </p>
              <p className="text-gray-500 text-[12px] leading-snug">
                Male or female — each in its own voice.
              </p>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </div>
  );
}

function InsideArialSection() {
  const pillars = [
    { icon: Mic, tone: 'text-cyan-400', title: 'Voice', text: 'Talk naturally. It answers like someone, not something.' },
    { icon: Cpu, tone: 'text-cyan-400', title: 'System Core', text: 'Memory, character and skills, visibly alive.' },
    { icon: Sparkles, tone: 'text-cyan-400', title: 'Characters', text: 'An assistant, a mentor, a best friend, or your own.' },
  ];

  const circuits = [
    { text: 'Memory: it remembers you. Your name, your day, the things you care about', dot: 'bg-cyan-400' },
    { text: 'Skills: the everyday things it can do for you on your PC, when you ask', dot: 'bg-emerald-400' },
    { text: 'Character: who it is. An assistant, a mentor, a best friend, or one you create', dot: 'bg-red-400' },
    { text: 'Settings: full control over how it listens, thinks and behaves', dot: 'bg-gray-400' },
  ];

  return (
    <section className="bg-transparent relative overflow-x-clip">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(10,10,21,0.4)_0%,_rgba(0,0,0,0.2)_100%)] pointer-events-none" />

      <div className="relative z-10 pt-24 md:pt-40 pb-0 px-4 flex flex-col items-center">
        <TwinkleStars />
        <div className="text-center relative z-20">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.5em' }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs font-medium text-cyan-400 uppercase mb-6 block"
          >
            Inside Arial
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-7xl font-medium text-white mb-6 tracking-tight"
          >
            Meet Arial.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-400 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto"
          >
            A character that lives inside your PC, with a voice, a personality, and a memory of you.
          </motion.p>
        </div>
      </div>

      <InterfaceShowcase />

      <div className="relative z-10 mt-10 md:mt-14 px-4 flex justify-center">
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl w-full mb-6">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.6 }}
              className="flex items-start gap-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.07] px-5 py-4 backdrop-blur-sm"
            >
              <item.icon className={`w-4 h-4 mt-0.5 shrink-0 ${item.tone}`} />
              <div>
                <p className="text-white text-[13px] font-semibold tracking-tight mb-0.5">{item.title}</p>
                <p className="text-gray-500 text-[12px] leading-snug">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative z-10 py-20 md:py-32 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="lg:order-2">
            <motion.span
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              whileInView={{ opacity: 1, letterSpacing: '0.45em' }}
              viewport={{ once: true }}
              className="text-[10px] md:text-xs font-medium text-cyan-400 uppercase mb-6 block"
            >
              The Character
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="text-3xl md:text-5xl font-medium text-white mb-6 tracking-tight"
            >
              Meet the mind you talk to.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="text-gray-400 text-base md:text-lg font-light leading-relaxed mb-8"
            >
              This is Arial&apos;s living core: the character you talk to. Hit Start AI, say something, and watch it think. Four circuits shape who it is:
            </motion.p>
            <ul className="space-y-4">
              {circuits.map((c, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
                  className="flex items-start gap-3.5"
                >
                  <span className={`mt-[8px] w-1.5 h-1.5 rounded-full ${c.dot} shrink-0`} />
                  <span className="text-gray-300 text-[14px] md:text-[15px] font-light leading-relaxed">
                    {c.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative"
            >
              <div
                className="absolute inset-0 blur-[70px] rounded-[2rem] pointer-events-none"
                style={{ backgroundColor: 'rgba(95, 208, 224, 0.22)', opacity: 0.18 }}
              />
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a12] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)]">
                <SmartImage
                  src={CORE_IMG.src}
                  alt={CORE_IMG.alt}
                  className="w-full h-auto"
                  sizes="(min-width: 1184px) 544px, (min-width: 1024px) calc((100vw - 96px) / 2), calc(100vw - 32px)"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <PushToTalkSection />
      <YourWorldSection />
      <ArialRemoteSection />

      <div className="flex flex-col items-center justify-center py-16 md:py-24 relative px-4">
        <div className="text-center">
          <motion.h3
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-3xl md:text-6xl font-medium text-white mb-6"
          >
            This isn&apos;t a feature list.
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-gray-500 text-lg md:text-2xl font-light mb-12"
          >
            It&apos;s the closest thing to having a sci-fi AI of your own inside your PC.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-10 py-5 rounded-full bg-white text-black font-semibold flex items-center gap-2.5 mx-auto transition-all duration-300 hover:bg-gray-100 shadow-[0_10px_40px_-10px_rgba(255,255,255,0.35)]"
          >
            Get to the Future
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useEffect(() => {
    document.title = 'Arial AI — The AI Character That Lives Inside Your PC';
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-white selection:bg-accent-500 selection:text-black">
      <SpaceBackground />
      <main>
        <section className="relative">
          <HeroSection />
        </section>
        <section className="relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.2 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-black pointer-events-none z-0"
          />
          <InsideArialSection />
        </section>
        <section className="relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0.5 }}
            whileInView={{ opacity: 0.1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="absolute inset-0 bg-black pointer-events-none z-0"
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2.5 }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,83,0.08)_0%,transparent_70%)] pointer-events-none z-0"
          />
          <PricingSection />
        </section>
        <section className="relative">
          <motion.div
            initial={{ opacity: 0.1 }}
            whileInView={{ opacity: 0.4 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-black pointer-events-none z-0"
          />
          <FaqSection className="pt-24 pb-12 border-t border-white/[0.04]" />
        </section>
      </main>
    </div>
  );
}
