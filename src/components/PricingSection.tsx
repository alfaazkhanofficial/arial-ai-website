import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Infinity as InfinityIcon, Smartphone, Sparkles } from 'lucide-react';
import { useLatestVersion } from '../lib/useLatestRelease';

export function PricingSection({
  isSubpage = false,
}: {
  isSubpage?: boolean;
  view?: 'lifetime' | 'cloud' | 'remote';
}) {
  const HeadingTag = isSubpage ? motion.h1 : motion.h2;
  const latestVersion = useLatestVersion();

  const FREE_ITEMS = [
    {
      label: 'What you get',
      items: [
        `Arial AI Gen 1 (v${latestVersion}) for Windows 10 & 11`,
        'Memory, Skills, Character, Visual Hub & Agent Hub',
        'All future Gen 1 updates via GitHub Releases',
      ],
    },
    {
      label: 'Companion & Control',
      items: [
        'Connect your own API keys — zero limits from us',
        'Arial Remote included to call & message from your phone',
      ],
    },
  ];

  const specs = [
    { label: 'Edition', value: 'Arial AI Gen 1' },
    { label: 'Version', value: latestVersion },
    { label: 'Cost', value: '100% Free' },
  ];

  return (
    <section id="pricing" className={`${isSubpage ? 'pt-4 pb-20' : 'py-32'} bg-transparent relative overflow-hidden`}>
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[560px_minmax(0,1fr)] items-center gap-8 sm:gap-12 lg:gap-20">
          <div className="lg:order-2 text-center lg:text-left">
            <HeadingTag
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] lg:leading-[1.02] font-black tracking-tighter text-white [text-wrap:balance]"
            >
              Step into the future.
            </HeadingTag>
            <p className="mt-4 sm:mt-6 max-w-md mx-auto lg:mx-0 text-[17px] sm:text-lg md:text-xl font-semibold text-gray-100 leading-snug [text-wrap:balance]">
              Arial AI Gen 1 is completely free for Windows.
            </p>
            <p className="mt-2 max-w-md lg:max-w-lg mx-auto lg:mx-0 text-[15px] sm:text-base font-medium text-gray-400 leading-relaxed [text-wrap:balance]">
              Download directly from GitHub, connect your own AI key, and talk to your PC.
            </p>
            <motion.dl
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="hidden sm:grid mt-10 grid-cols-3 max-w-lg mx-auto lg:mx-0 border-t border-white/[0.1] divide-x divide-white/[0.1] text-left"
            >
              {specs.map((s) => (
                <div key={s.label} className="pt-5 px-5 first:pl-0">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">
                    {s.label}
                  </dt>
                  <dd className="mt-2 text-[17px] font-semibold text-white whitespace-nowrap">
                    {s.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <div className="lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative mx-auto w-full max-w-[560px]"
            >
              <div className="lt-glass">
                <div className="relative z-[1] flex h-full flex-col p-5 sm:p-8 lg:p-[clamp(1.75rem,3.6vh,2.5rem)]">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <h3 className="text-[12px] sm:text-[13px] font-bold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-blue-300">
                      Arial AI <span className="text-gray-500">· Gen 1</span>
                    </h3>
                    <div className="lt-pill px-3 py-1 rounded-full text-blue-100 text-[11px] font-bold tracking-wider uppercase">
                      Free Release
                    </div>
                  </div>

                  <div className="mt-4 sm:mt-6 flex items-end gap-3">
                    <span className="text-6xl sm:text-[5.5rem] leading-[0.85] font-bold text-white tracking-tighter whitespace-nowrap">
                      Free
                    </span>
                    <span className="text-base sm:text-lg text-gray-400 font-medium">v{latestVersion}</span>
                  </div>

                  <p className="mt-4 sm:mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-gray-200">
                    <InfinityIcon className="w-4 h-4 shrink-0 text-blue-400" />
                    No subscription. Built by Alfaaz Khan.
                  </p>

                  <div className="mt-5 sm:mt-7">
                    <Link
                      to="/download"
                      className="lt-btn group relative flex items-center justify-between w-full p-1.5 pl-7 rounded-2xl overflow-hidden"
                    >
                      <span className="text-white font-bold text-[16px] tracking-wide uppercase pr-2 leading-tight">
                        Get to the Future
                      </span>
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:translate-x-0.5 bg-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.18)]">
                        <ArrowRight className="w-5 h-5 text-blue-600" />
                      </div>
                    </Link>
                  </div>

                  <div
                    aria-hidden="true"
                    className="mt-5 sm:mt-8 h-px bg-gradient-to-r from-white/[0.02] via-white/[0.16] to-white/[0.02]"
                  />

                  <div className="pt-4 sm:pt-7">
                    {FREE_ITEMS.map((group, gIdx) => (
                      <div key={group.label} className={gIdx > 0 ? 'mt-4 sm:mt-6' : ''}>
                        <p className="text-[12px] font-bold tracking-[0.14em] text-gray-400 uppercase">
                          {group.label}
                        </p>
                        <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <span className="lt-tick mt-px w-5 h-5 rounded-full flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3 text-white stroke-[3.5px]" />
                              </span>
                              <span className="text-[15px] sm:text-[15.5px] text-gray-100 font-medium leading-snug">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 sm:mt-16 lg:mt-20 rounded-3xl p-px bg-gradient-to-b from-white/[0.2] to-white/[0.06]"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#1a1a1d] to-[#131315] p-6 sm:p-8">
            <div className="flex items-start gap-5 flex-1 min-w-0">
              <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 items-center justify-center shrink-0">
                <Smartphone className="w-6 h-6 text-gray-200" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Arial Remote
                  </h3>
                  <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[12px] font-semibold text-gray-300">
                    Included free
                  </span>
                </div>
                <p className="mt-2 text-[15px] text-gray-400 font-medium leading-relaxed">
                  Call or message your Arial PC character from any phone browser via{' '}
                  <span className="text-white/80">arial-remote.alfaazkhan3617.workers.dev</span>.
                </p>
              </div>
            </div>
            <Link
              to="/remote"
              className="group shrink-0 inline-flex items-center justify-between gap-4 w-full md:w-auto rounded-xl bg-white/[0.06] border border-white/15 hover:bg-white/[0.1] hover:border-white/25 p-1 pl-5 transition-colors"
            >
              <span className="text-white font-bold text-[14px] uppercase tracking-tight inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-300" /> Explore Remote
              </span>
              <span className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-[18px] h-[18px] text-white" />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
