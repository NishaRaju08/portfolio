'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaGlobe, FaRobot } from 'react-icons/fa';
import { SiReact } from 'react-icons/si';
import Image from 'next/image';

const floatingTiles = [
  {
    Icon: SiReact,
    label: 'React & React Native',
    className: 'left-2 sm:-left-12 top-[16%]',
    delay: '0s',
  },
  {
    Icon: FaGlobe,
    label: 'Web applications',
    className: 'left-2 sm:-left-10 bottom-[32%]',
    delay: '1s',
  },
  {
    Icon: FaCode,
    label: 'Software engineering',
    className: 'right-2 sm:-right-12 top-[24%]',
    delay: '0.5s',
  },
  {
    Icon: FaRobot,
    label: 'AI features',
    className: 'right-2 sm:-right-10 bottom-[38%]',
    delay: '1.5s',
  },
];

const stats = [
  { icon: 'work_outline', value: '3+', label: 'Years Experience' },
  { icon: 'deployed_code', value: '20+', label: 'Projects' },
  { icon: 'devices', value: 'Web + Mobile', label: 'Platforms' },
  { icon: 'memory', value: 'AI', label: 'Integrations' },
];

export default function Hero() {
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / 60;
      const y = (e.clientY - window.innerHeight / 2) / 60;
      if (imgWrapRef.current) {
        imgWrapRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden flex min-h-screen flex-col pt-[96px] lg:pt-[96px] pb-6"
    >
      {/* Reference background: dark teal waves + grid */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030f16]/40 via-transparent to-[#04141d]/70" />
      </div>

      <div className="max-w-7xl mx-auto px-gutter w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* ---- Copy ---- */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_10px_rgba(113,216,200,0.9)] animate-pulse" />
              <span className="text-[13px] font-medium text-white/85">
                Software Engineer
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-6 font-display text-[54px] sm:text-[72px] lg:text-[84px] font-extrabold leading-[1.02] tracking-[-0.02em] text-white"
            >
              Nisha{' '}
              <span className="relative inline-block text-tertiary">
                Raju
                <svg
                  aria-hidden
                  className="absolute -bottom-3 left-0 w-full text-tertiary/80"
                  viewBox="0 0 220 22"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 13 C 60 5, 130 20, 216 7 M28 19 C 90 13, 150 20, 206 13"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mt-7 font-headline text-[26px] sm:text-[32px] lg:text-[34px] font-semibold leading-[1.3] text-white max-w-xl"
            >
              I build polished software that turns complex ideas into{' '}
              <span className="text-tertiary">simple products.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26 }}
              className="mt-5 text-[15px] sm:text-base leading-relaxed text-white/60 max-w-lg"
            >
              Software Engineer with 3+ years of experience building web and
              mobile applications — React, Next.js, React Native and
              TypeScript — with a passion for clean code, beautiful UI and
              intelligent, AI-powered solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-tertiary px-7 py-3.5 font-headline text-[15px] font-bold text-[#03211c] shadow-[0_10px_36px_-8px_rgba(113,216,200,0.65)] transition-all hover:shadow-[0_14px_44px_-8px_rgba(113,216,200,0.8)] hover:-translate-y-0.5"
              >
                View My Work
                <span className="material-symbols-outlined text-[19px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.04] px-7 py-3.5 font-headline text-[15px] font-bold text-white backdrop-blur-sm transition-all hover:border-tertiary/60 hover:text-tertiary"
              >
                Let&apos;s Talk
                <span className="material-symbols-outlined text-[19px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  arrow_outward
                </span>
              </a>
            </motion.div>
          </div>

          {/* ---- Portrait ---- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="lg:col-span-5 relative flex justify-center items-center z-10"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
              <div
                aria-hidden
                className="absolute inset-8 bg-tertiary/20 rounded-full blur-[90px] animate-pulse"
              />
              <div
                ref={imgWrapRef}
                className="relative transition-transform duration-300 ease-out will-change-transform"
              >
                <span
                  aria-hidden
                  className="material-symbols-outlined absolute -top-7 -right-3 sm:-right-6 z-20 text-[26px] text-tertiary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_awesome
                </span>

                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/15 shadow-[0_36px_90px_-28px_rgba(0,0,0,0.85)] ring-1 ring-tertiary/20">
                  <Image
                    src="/images/nisha.jpeg"
                    alt="Nisha Raju — Software Engineer"
                    fill
                    priority
                    sizes="(max-width: 640px) 90vw, 400px"
                    className="object-cover object-[center_16%] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[#04141d]/35 via-transparent to-transparent"
                  />
                </div>

                {/* Floating tech tiles */}
                {floatingTiles.map((tile) => (
                  <div
                    key={tile.label}
                    aria-hidden
                    className={`float-anim absolute z-20 hidden sm:flex h-[52px] w-[52px] items-center justify-center rounded-[14px] border border-tertiary/25 bg-[#071c28]/85 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md ${tile.className}`}
                    style={{ animationDelay: tile.delay }}
                  >
                    <tile.Icon className="text-[24px] text-tertiary" />
                  </div>
                ))}

                {/* Name strip overlapping the portrait */}
                <div className="absolute -bottom-7 left-1/2 z-20 flex w-[106%] max-w-[440px] -translate-x-1/2 items-center gap-3 sm:gap-4 rounded-2xl border border-tertiary/25 bg-[#061722]/92 px-4 sm:px-5 py-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-[7px] w-2 h-2 shrink-0 rounded-full bg-tertiary shadow-[0_0_8px_rgba(113,216,200,0.9)]" />
                    <div className="min-w-0">
                      <p className="font-headline text-[13px] font-bold uppercase tracking-[0.08em] text-white whitespace-nowrap">
                        Nisha Raju
                      </p>
                      <p className="text-[11px] leading-tight text-tertiary mt-0.5 whitespace-nowrap">
                        Software Engineer
                      </p>
                    </div>
                  </div>
                  <div aria-hidden className="h-9 w-px shrink-0 bg-white/15" />
                  <p className="text-[11px] sm:text-xs text-white/75 whitespace-nowrap">
                    Web &nbsp;•&nbsp; Mobile &nbsp;•&nbsp; AI
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ---- Stats bar ---- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-20 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7 rounded-2xl border border-white/10 bg-[#07141f]/75 px-6 sm:px-8 py-5 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md lg:divide-x lg:divide-white/10"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-center gap-4 lg:px-4"
            >
              <span className="flex shrink-0 items-center gap-1.5 text-tertiary">
                <span className="material-symbols-outlined text-[30px]">
                  {stat.icon}
                </span>
              </span>
              <span>
                <span className="block font-headline text-lg sm:text-xl font-bold leading-tight text-white whitespace-nowrap">
                  {stat.value}
                </span>
                <span className="block text-xs text-white/55 mt-0.5">
                  {stat.label}
                </span>
              </span>
            </div>
          ))}
        </motion.div>

        {/* ---- Scroll cue ---- */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mx-auto mt-5 flex flex-col items-center text-white/50 transition-colors hover:text-tertiary"
          aria-label="Scroll down to About"
        >
          <span className="material-symbols-outlined text-[20px] animate-bounce">
            arrow_downward
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-wide">
            Scroll Down
          </span>
          <span className="material-symbols-outlined text-[15px] -mt-0.5">
            keyboard_arrow_down
          </span>
        </motion.a>
      </div>
    </section>
  );
}
