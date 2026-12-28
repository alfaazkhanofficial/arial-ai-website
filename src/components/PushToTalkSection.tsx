import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Volume2 } from 'lucide-react';
import { HER_LOOKS } from './HerStage';

type PttState = 'quiet' | 'held' | 'sending' | 'thinking' | 'speaking';

const STATE_DURATIONS: Record<PttState, number> = {
  quiet: 1700,
  held: 2400,
  sending: 900,
  thinking: 1100,
  speaking: 3000,
};

const NEXT_STATE: Record<PttState, PttState> = {
  quiet: 'held',
  held: 'sending',
  sending: 'thinking',
  thinking: 'speaking',
  speaking: 'quiet',
};

const MANUAL_COOLDOWN_MS = 7000;

const STATE_LABELS: Record<PttState, string> = {
  quiet: '',
  held: 'Listening… let go to send',
  sending: 'Sending when you pause',
  thinking: 'Arial is thinking',
  speaking: 'Arial is speaking',
};

function Equalizer() {
  return (
    <span className="ta-eq" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <i key={i} />
      ))}
    </span>
  );
}

function TopBar({ state }: { state: PttState }) {
  const quiet = state === 'quiet';
  const listening = state === 'held' || state === 'sending';
  return (
    <div
      className={`absolute left-1/2 top-0 z-20 -translate-x-1/2 overflow-hidden border border-t-0 bg-black transition-all duration-[420ms] [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] ${
        quiet
          ? 'h-[5px] w-[58px] rounded-b-[6px] border-white/10'
          : 'h-[30px] w-[min(222px,80%)] rounded-b-[16px] sm:w-[min(222px,62%)] border-white/[0.08] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.8)]'
      }`}
    >
      <div
        className={`flex h-[30px] items-center gap-2 pl-[3px] pr-[3px] transition-opacity duration-200 ${
          quiet ? 'opacity-0' : 'opacity-100 delay-150'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-6 w-6 shrink-0 rounded-full bg-[#03141b] bg-no-repeat [filter:brightness(1.45)_saturate(1.1)] ${
            listening
              ? 'shadow-[0_0_0_1.5px_rgb(0,229,255),0_0_8px_rgba(0,229,255,0.6)]'
              : 'shadow-[0_0_0_1.5px_rgba(0,229,255,0.5)]'
          }`}
          style={{
            backgroundImage: `url(${HER_LOOKS[0].poster})`,
            backgroundSize: '40px auto',
            backgroundPosition: '-8px 100%',
          }}
        />
        {state === 'speaking' && (
          <span className="text-[#00e5ff]/85">
            <Equalizer />
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-[10.5px] font-medium leading-4 text-white/85 sm:text-[11px]">
          {STATE_LABELS[state]}
        </span>
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white/55">
          {listening ? <Mic className="h-3 w-3 text-[#00e5ff]" /> : <Volume2 className="h-3 w-3" />}
        </span>
      </div>
    </div>
  );
}

function LaptopScreen({ state }: { state: PttState }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[5px] bg-[linear-gradient(160deg,#0d1a24,#06090d_60%)]">
      <div className="absolute inset-x-0 top-0 bottom-[9%] flex flex-col bg-[#0f1216]">
        <div className="flex h-[11%] min-h-[16px] items-end gap-1 bg-[#0a0c0f] px-2">
          <span className="mb-0 h-[78%] w-[24%] rounded-t-[5px] bg-[#0f1216]" />
          <span className="mb-[2px] h-[60%] w-[18%] rounded-t-[5px] bg-white/[0.04]" />
          <span className="mb-[2px] h-[60%] w-[14%] rounded-t-[5px] bg-white/[0.03]" />
        </div>
        <div className="flex h-[10%] min-h-[14px] items-center gap-2 px-2">
          <span className="h-[3px] w-[3px] rounded-full bg-white/20" />
          <span className="h-[3px] w-[3px] rounded-full bg-white/20" />
          <span className="h-[55%] flex-1 rounded-full bg-white/[0.05]" />
        </div>
        <div className="grid flex-1 grid-cols-[1.7fr_1fr] gap-[4%] p-[4%] pt-[2%]">
          <div className="flex flex-col gap-[6%]">
            <span className="block flex-1 rounded-[4px] bg-[linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))]" />
            <span className="block h-[7%] w-[70%] rounded-full bg-white/[0.08]" />
            <span className="block h-[5%] w-[45%] rounded-full bg-white/[0.04]" />
          </div>
          <div className="flex flex-col gap-[7%]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex flex-1 gap-[8%]">
                <span className="block w-[45%] rounded-[3px] bg-white/[0.05]" />
                <span className="flex flex-1 flex-col justify-center gap-[18%]">
                  <span className="block h-[16%] rounded-full bg-white/[0.06]" />
                  <span className="block h-[16%] w-[60%] rounded-full bg-white/[0.04]" />
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[9%] items-center justify-center gap-[1.6%] border-t border-white/[0.05] bg-[#0b0e12]/95">
        <span className="h-[46%] w-[3.2%] rounded-[2px] bg-[#3aa0ff]/70" />
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-[46%] w-[3.2%] rounded-[3px] ${i === 1 ? 'bg-white/25' : 'bg-white/[0.12]'}`}
          />
        ))}
        <span className="absolute right-[3%] h-[24%] w-[7%] rounded-full bg-white/[0.12]" />
      </div>
      <TopBar state={state} />
    </div>
  );
}

const KEY_ROWS: Array<Array<[string, number, string?]>> = [
  [['Esc', 1], ['F1', 1], ['F2', 1], ['F3', 1], ['F4', 1], ['F5', 1], ['F6', 1], ['F7', 1], ['F8', 1], ['F9', 1], ['F10', 1], ['F11', 1], ['F12', 1]],
  [['`', 1, 'tick'], ['1', 1], ['2', 1], ['3', 1], ['4', 1], ['5', 1], ['6', 1], ['7', 1], ['8', 1], ['9', 1], ['0', 1], ['-', 1], ['=', 1], ['⌫', 2]],
  [['Tab', 1.5], ['Q', 1], ['W', 1], ['E', 1], ['R', 1], ['T', 1], ['Y', 1], ['U', 1], ['I', 1], ['O', 1], ['P', 1], ['[', 1], [']', 1], ['\\', 1.5]],
  [['Caps', 1.75], ['A', 1], ['S', 1], ['D', 1], ['F', 1], ['G', 1], ['H', 1], ['J', 1], ['K', 1], ['L', 1], [';', 1], ["'", 1], ['Enter', 2.25]],
  [['Shift', 2.25], ['Z', 1], ['X', 1], ['C', 1], ['V', 1], ['B', 1], ['N', 1], ['M', 1], [',', 1], ['.', 1], ['/', 1], ['Shift', 2.75]],
  [['Ctrl', 1.25], ['Fn', 1], ['Win', 1.25], ['Alt', 1.25], ['', 5.75], ['Alt', 1.25], ['Ctrl', 1.25], ['◀', 1], ['▶', 1]],
];

function Keyboard({
  down,
  hint,
  onPress,
  onRelease,
}: {
  down: boolean;
  hint: boolean;
  onPress: () => void;
  onRelease: () => void;
}) {
  return (
    <div className="flex select-none flex-col gap-[3px] sm:gap-1" aria-hidden="true">
      {KEY_ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-[3px] sm:gap-1">
          {row.map(([label, flex, kind], keyIdx) => {
            const isTick = kind === 'tick';
            return (
              <span
                key={`${label}-${keyIdx}`}
                onPointerDown={
                  isTick
                    ? (e) => {
                        e.preventDefault();
                        onPress();
                      }
                    : undefined
                }
                onPointerUp={isTick ? onRelease : undefined}
                onPointerLeave={isTick && down ? onRelease : undefined}
                onPointerCancel={isTick ? onRelease : undefined}
                className={`ta-key relative grid min-w-0 place-items-center rounded-[4px] border leading-none ${
                  rowIdx === 0
                    ? 'h-[14px] text-[6.5px] sm:h-[17px] sm:text-[7.5px]'
                    : 'h-[19px] text-[7.5px] sm:h-[25px] sm:text-[9px]'
                } ${
                  isTick
                    ? `z-10 cursor-pointer touch-none font-mono !text-[11px] sm:!text-[14px] ${
                        down
                          ? 'is-down border-cyan-300/80 bg-cyan-300/[0.28] text-white shadow-[0_0_14px_rgba(0,229,255,0.45)]'
                          : 'border-cyan-300/45 bg-[#121a20] text-white/90'
                      } ${hint && !down ? 'ta-key-hint' : ''}`
                    : 'border-white/[0.06] bg-[#121519] text-white/30'
                }`}
                style={{ flex: `${flex} 1 0` }}
              >
                {label}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function LaptopDemo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<PttState>('quiet');
  const [visible, setVisible] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);
  const [manual, setManual] = useState(false);
  const cooldownRef = useRef(0);
  const stateRef = useRef<PttState>(state);
  stateRef.current = state;

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCanAnimate(true);
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.3,
    });
    if (wrapRef.current) observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      !visible ||
      (state === 'held' && manual) ||
      (state === 'quiet' && (manual || !canAnimate)) ||
      (!canAnimate && !manual)
    ) {
      return;
    }
    const timer = setTimeout(() => setState(NEXT_STATE[state]), STATE_DURATIONS[state]);
    return () => clearTimeout(timer);
  }, [visible, canAnimate, manual, state]);

  const handlePress = useCallback(() => {
    clearTimeout(cooldownRef.current);
    setManual(true);
    setState('held');
  }, []);

  const handleRelease = useCallback(() => {
    if (stateRef.current === 'held') {
      setState('sending');
      clearTimeout(cooldownRef.current);
      cooldownRef.current = window.setTimeout(() => setManual(false), MANUAL_COOLDOWN_MS);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const isInput = (el: EventTarget | null) =>
      el instanceof HTMLElement &&
      (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.code === 'Backquote' &&
        !e.repeat &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.metaKey &&
        !isInput(e.target)
      ) {
        handlePress();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Backquote') handleRelease();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', handleRelease);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', handleRelease);
    };
  }, [visible, handlePress, handleRelease]);

  useEffect(() => () => clearTimeout(cooldownRef.current), []);

  return (
    <div ref={wrapRef} className="relative">
      <div className="pointer-events-none absolute inset-x-[8%] inset-y-[10%] rounded-[3rem] bg-cyan-400/[0.10] blur-[70px]" />
      <div className="relative mx-[5%] rounded-t-[14px] border border-white/[0.09] bg-[#0a0c0f] p-[2.2%] pb-[3%] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.95)]">
        <span className="absolute left-1/2 top-[0.9%] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-white/15" />
        <LaptopScreen state={state} />
      </div>
      <div className="relative rounded-b-[16px] rounded-t-[3px] border border-white/[0.09] bg-[linear-gradient(180deg,#171a1e,#0f1114)] px-[5%] pb-[4%] pt-[3.5%] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.95)]">
        <span className="absolute inset-x-[38%] top-0 h-[5px] rounded-b-[6px] bg-black/50" />
        <Keyboard down={state === 'held'} hint={!manual} onPress={handlePress} onRelease={handleRelease} />
        <span className="mx-auto mt-[3.5%] block h-[22px] w-[34%] rounded-[6px] border border-white/[0.05] bg-white/[0.02] sm:h-[30px]" />
      </div>
      <p className="mt-5 text-center text-[12px] text-white/40">
        <span className="hidden [@media(pointer:fine)]:inline">
          Try it: hold <kbd className="font-mono text-white/70">`</kbd> on your keyboard.
        </span>
        <span className="[@media(pointer:fine)]:hidden">
          Try it: press and hold the <kbd className="font-mono text-white/70">`</kbd> key.
        </span>
      </p>
      <span className="sr-only" aria-live="polite">
        {STATE_LABELS[state]}
      </span>
    </div>
  );
}

const PTT_POINTS = [
  'One key that works in every app. Prefer another? Pick Ctrl + Space, Ctrl + ` or Insert.',
  'A small bar at the top of your screen keeps Arial close, and steps aside during your calls.',
  'Like hands-free better? Switch back to a normal conversation anytime.',
];

export function PushToTalkSection() {
  return (
    <div className="relative z-10 px-4 py-20 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:order-2">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.45em' }}
            viewport={{ once: true }}
            className="mb-6 block text-[10px] font-medium uppercase text-cyan-400 md:text-xs"
          >
            Push-to-talk
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="mb-6 text-3xl font-medium tracking-tight text-white md:text-5xl"
          >
            Hold one key. Talk from any app.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="mb-8 text-base font-light leading-relaxed text-gray-400 md:text-lg"
          >
            Hold the key below Esc, say what&apos;s on your mind, and let go. Arial answers right away, while you stay in whatever you&apos;re doing.
          </motion.p>
          <ul className="space-y-4">
            {PTT_POINTS.map((text, idx) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: 14 }}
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
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mx-auto w-full max-w-[560px] lg:order-1"
        >
          <LaptopDemo />
        </motion.div>
      </div>
    </div>
  );
}
