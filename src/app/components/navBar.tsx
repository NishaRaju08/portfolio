'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaBars, FaRegFileAlt, FaTimes } from 'react-icons/fa';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems
        .filter((item) => item.href.includes('#'))
        .map((item) => {
          const hash = item.href.slice(item.href.indexOf('#'));
          return {
            name: item.name,
            el: document.querySelector(hash),
          };
        });

      let current = 'Home';
      for (const section of sections) {
        if (!section.el) continue;
        const rect = section.el.getBoundingClientRect();
        if (rect.top <= 120) current = section.name;
      }
      setActive(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#04141d]/90 backdrop-blur-md border-white/10 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)]'
          : 'bg-[#04141d]/35 backdrop-blur-sm border-white/5'
      }`}
    >
      <div className="flex justify-between items-center px-gutter py-2.5 max-w-7xl mx-auto">
        <a href="/" className="flex items-center gap-2.5" aria-label="Nisha Raju Home">
          <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-[10px]">
            <Image
              src="/images/logo.png"
              alt="Nisha Raju Logo"
              width={1024}
              height={1024}
              className="h-full w-full object-cover scale-[2.05] [transform-origin:55%_19%]"
              priority
            />
          </span>
          <span className="font-headline text-[15px] font-semibold text-white">
            Nisha Raju
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 xl:gap-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`font-body text-sm transition-colors ${
                active === item.name
                  ? 'text-tertiary font-semibold border-b-2 border-tertiary pb-1'
                  : 'text-white/70 hover:text-tertiary'
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/Nisha_Raju_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-white transition-all hover:border-tertiary/60 hover:text-tertiary"
          >
            <FaRegFileAlt className="text-[15px]" aria-hidden />
            Resume
          </a>
          <a
            href="/#contact"
            className="group hidden lg:inline-flex items-center gap-2 rounded-full bg-tertiary px-5 py-2 text-sm font-bold text-[#03211c] shadow-[0_8px_30px_-8px_rgba(113,216,200,0.7)] transition-all hover:-translate-y-0.5"
          >
            Let&apos;s Work Together
            <span className="material-symbols-outlined text-[17px] transition-transform group-hover:translate-x-0.5">
              arrow_forward
            </span>
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-on-surface-variant hover:text-tertiary transition-colors p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#04141d] border-t border-white/10">
          <div className="px-gutter py-6 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block px-3 py-2 rounded-lg transition-colors ${
                  active === item.name
                    ? 'text-tertiary bg-tertiary/10 font-bold'
                    : 'text-on-surface-variant hover:text-tertiary hover:bg-surface-container-high'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="mt-3 block text-center bg-tertiary text-[#03211c] font-bold px-6 py-3 rounded-full"
            >
              Let&apos;s Work Together
            </a>
            <a
              href="/Nisha_Raju_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-3 block text-center border border-white/20 text-white font-bold px-6 py-3 rounded-full"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
