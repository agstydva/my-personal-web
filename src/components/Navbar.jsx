import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { GB, ID, JP } from 'country-flag-icons/react/3x2';

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English', Flag: GB },
  { code: 'id', label: 'Bahasa Indonesia', Flag: ID },
  { code: 'ja', label: '日本語', Flag: JP },
];

const LanguageDropdown = ({ scrolled }) => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);

  const currentCode = LANGUAGE_OPTIONS.some((opt) => opt.code === i18n.language)
    ? i18n.language
    : 'en';
  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === currentCode) || LANGUAGE_OPTIONS[0];
  const CurrentFlag = currentOption.Flag;

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const selectLanguage = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const focusOption = (index) => {
    const wrapped = (index + LANGUAGE_OPTIONS.length) % LANGUAGE_OPTIONS.length;
    optionRefs.current[wrapped]?.focus();
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      const activeIdx = LANGUAGE_OPTIONS.findIndex((opt) => opt.code === currentCode);
      const nextIdx = e.key === 'ArrowDown' ? activeIdx : LANGUAGE_OPTIONS.length - 1;
      requestAnimationFrame(() => focusOption(nextIdx));
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
    }
  };

  const handleOptionKeyDown = (e, index) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusOption(index + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusOption(index - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusOption(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusOption(LANGUAGE_OPTIONS.length - 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('nav.selectLanguage')}: ${currentOption.label}`}
        title={currentOption.label}
        className={`min-w-[44px] min-h-[44px] h-11 px-2.5! py-0! rounded-full! inline-flex items-center justify-center gap-1.5 border! shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
          scrolled
            ? 'bg-white/10! text-gray-200! hover:bg-white/20! border-white/15!'
            : 'bg-white! text-slate-700! hover:bg-slate-100! border-slate-200! shadow-sm'
        } dark:bg-slate-800! dark:text-slate-100! dark:hover:bg-slate-700! dark:border-slate-700!`}
      >
        <CurrentFlag
          aria-hidden="true"
          className="w-6 h-4 rounded-sm ring-1 ring-black/15 dark:ring-white/25 overflow-hidden block shrink-0"
        />
        <svg
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('nav.selectLanguage')}
          className="absolute right-0 mt-2 p-1.5 flex flex-col items-center gap-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl z-50"
        >
          {LANGUAGE_OPTIONS.map((option, index) => {
            const isSelected = option.code === currentCode;
            const FlagIcon = option.Flag;
            return (
              <button
                key={option.code}
                ref={(el) => {
                  optionRefs.current[index] = el;
                }}
                type="button"
                role="option"
                aria-selected={isSelected}
                aria-label={option.label}
                title={option.label}
                onClick={() => selectLanguage(option.code)}
                onKeyDown={(e) => handleOptionKeyDown(e, index)}
                className={`min-w-[44px] min-h-[44px] w-11 h-11 p-0! rounded-lg! border-0! flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                  isSelected
                    ? 'bg-indigo-50! dark:bg-indigo-950/60! ring-2 ring-indigo-600 dark:ring-indigo-400'
                    : 'bg-transparent! hover:bg-slate-100! dark:bg-transparent! dark:hover:bg-slate-800!'
                }`}
              >
                <FlagIcon
                  aria-hidden="true"
                  className="w-6 h-4 rounded-sm ring-1 ring-black/15 dark:ring-white/25 overflow-hidden block shrink-0"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  const navLinks = [
    { key: 'home', href: '/#home' },
    { key: 'skills', href: '/#skills' },
    { key: 'work', href: '/#working-experience' }, 
    { key: 'projects', href: '/#projects' },
    { key: 'education', href: '/#education' },     
    { key: 'organization', href: '/#organization' }, 
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    } catch {}
    setIsDark(nextDark);
  };

  const ThemeToggleButton = () => (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('nav.switchToLight') : t('nav.switchToDark')}
      title={isDark ? t('nav.switchToLight') : t('nav.switchToDark')}
      className={`min-w-[44px] min-h-[44px] w-11 h-11 p-0! rounded-full! inline-flex items-center justify-center shrink-0 border! transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
        scrolled
          ? 'bg-white/10! text-gray-200! hover:bg-white/20! border-white/15!'
          : 'bg-white! text-slate-700! hover:bg-slate-100! border-slate-200! shadow-sm'
      } dark:bg-slate-800! dark:text-amber-300! dark:hover:bg-slate-700! dark:border-slate-700!`}
    >
      {isDark ? (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m8.66-10h-1M4.34 12h-1m15.07 6.07l-.7-.7M6.34 6.34l-.7-.7m12.73 0l-.7.7M6.34 17.66l-.7.7M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 dark:bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-white/10 dark:border-slate-800'
          : 'bg-transparent dark:bg-slate-950/90 dark:backdrop-blur-md dark:border-b dark:border-slate-800 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-3">
          
          {/* --- LOGO --- */}
          <div className="flex-shrink-0 cursor-pointer z-50"> 
            <a href="/#home" className="text-xl sm:text-2xl font-bold text-white dark:text-slate-50! tracking-wide whitespace-nowrap">
              Agastya <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Dava</span>
            </a>
          </div>

          {/* --- DESKTOP MENU --- */}
          <div className="hidden md:flex items-center gap-4 lg:gap-7">
            {navLinks.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-gray-300 dark:text-slate-300! hover:text-white dark:hover:text-white! transition-colors duration-300 text-sm font-medium relative group whitespace-nowrap shrink-0"
              >
                {t(`nav.${item.key}`)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <div className="flex items-center gap-2 shrink-0">
              <LanguageDropdown scrolled={scrolled} />
              <ThemeToggleButton />
            </div>
          </div>

          {/* --- MOBILE TOGGLE BUTTON --- */}
          <div className="md:hidden flex items-center gap-2 z-50 shrink-0">
            <LanguageDropdown scrolled={scrolled} />
            <ThemeToggleButton />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className="text-gray-300 dark:text-slate-300! dark:bg-slate-800! dark:border-slate-700! hover:text-white dark:hover:text-white! focus:outline-none transition-transform duration-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU DROPDOWN --- */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#0a0a0a]/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-white/10 dark:border-slate-800 shadow-2xl transition-all duration-300 ease-in-out origin-top ${
          isOpen 
            ? 'opacity-100 scale-y-100 translate-y-0 visible' 
            : 'opacity-0 scale-y-95 -translate-y-2 invisible'
        }`}
      >
        <div className="px-4 py-6 space-y-4 flex flex-col items-center">
          {navLinks.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-3 py-3 rounded-lg text-lg font-medium text-gray-300 dark:text-slate-300! hover:text-white dark:hover:text-white! hover:bg-white/10 dark:hover:bg-slate-800 transition-all active:scale-95"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;