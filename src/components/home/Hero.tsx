import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, CalendarCheck, MapPin, Award, ShieldCheck, Phone, ChevronDown, MousePointer2 } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { CLINIC, INVESTIGATIONAL_NOTICE } from '@/lib/constants';
import { RevealWords } from '@/components/Reveal';
import { HeroVisual } from '@/components/HeroVisual';

gsap.registerPlugin(ScrollTrigger);

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // parallax on the background layer
  useEffect(() => {
    if (reduced || !bgRef.current || !sectionRef.current) return;
    const tween = gsap.to(bgRef.current, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* ---------- parallax background ---------- */}
      <div ref={bgRef} className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-brand-gradient" />
        {/* depth glows */}
        <div className="absolute -right-48 top-1/3 h-[720px] w-[720px] rounded-full bg-gold-400/25 blur-[160px]" />
        <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-maroon-900/60 blur-[140px]" />
        {/* cellular pattern — masked so it fades instead of repeating loudly */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          style={{ maskImage: 'radial-gradient(ellipse 90% 80% at 68% 42%, black 25%, transparent 78%)', WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 68% 42%, black 25%, transparent 78%)' }}
        >
          <defs>
            <pattern id="cells" width="160" height="160" patternUnits="userSpaceOnUse">
              <circle cx="42" cy="42" r="34" fill="none" stroke="#EBC56E" strokeWidth="1.1" />
              <circle cx="42" cy="42" r="12" fill="#EBC56E" opacity="0.5" />
              <circle cx="128" cy="112" r="24" fill="none" stroke="#F3DB9E" strokeWidth="0.9" />
              <circle cx="128" cy="112" r="8" fill="#F3DB9E" opacity="0.45" />
              <circle cx="118" cy="26" r="7" fill="none" stroke="#EBC56E" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cells)" />
        </svg>
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay"
          aria-hidden="true"
        >
          <filter id="rgm-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#rgm-noise)" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-cream" />
      </div>

      {/* ---------- floating gold cells (decorative) ---------- */}
      {!reduced && (
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <motion.div className="absolute right-[8%] top-[12%] h-16 w-16 rounded-full border-2 border-gold-300/40" animate={{ y: [0, -14, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute left-[4%] bottom-[22%] h-10 w-10 rounded-full bg-gold-400/20 blur-sm" animate={{ y: [0, 12, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute left-[42%] top-[10%] h-6 w-6 rounded-full border border-gold-300/50" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />
        </div>
      )}

      {/* ---------- content ---------- */}
      <div className="container-x grid items-center gap-14 pb-24 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-6 lg:pb-32 lg:pt-24">
        {/* copy */}
        <div className="max-w-2xl">
          <motion.p
            {...rise(0.15)}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-300/30 bg-cream/5 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-300 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-300" />
            </span>
            Regenerative Medicine · Kondapur, Hyderabad
          </motion.p>

          <h1 className="mt-6 font-serif text-display-xl leading-[1.04] text-cream">
            <RevealWords text="Stem Cell —" delay={0.25} trigger="mount" />
            <br />
            <RevealWords
              text="Your Own Healing Kit."
              delay={0.55}
              trigger="mount"
              className="italic"
              wordClassName="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-200 bg-clip-text text-transparent"
            />
          </h1>

          <motion.p {...rise(0.85)} className="mt-7 text-base leading-relaxed text-cream/80 sm:text-lg">
            Complete stem cell solutions and treatments under one roof — along with aesthetics,
            genetics and day-care procedures. Every plan starts with a doctor-led consultation,
            and suitability is <em className="not-italic text-gold-200">evaluated individually</em>.
          </motion.p>

          <motion.div {...rise(1)} className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/book" className="btn-gold !px-7 !py-3.5">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Consultation
            </Link>
            <a
              href={CLINIC.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !border-cream/30 !bg-cream/10 !text-cream hover:!border-gold-300 hover:!text-gold-300"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <a
              href={`tel:${CLINIC.phones[0].tel}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cream/75 transition-colors hover:text-gold-300"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {CLINIC.phones[0].display}
            </a>
          </motion.div>

          {/* trust chips */}
          <motion.div {...rise(1.15)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-cream/70">
            <span className="flex items-center gap-2">
              <Award className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              {CLINIC.doctor.name}, {CLINIC.doctor.degrees}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              {CLINIC.address.line1}
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              ICMR &amp; NDCT compliant practices
            </span>
          </motion.div>
          <motion.p {...rise(1.25)} className="mt-4 max-w-xl text-[0.68rem] leading-relaxed text-cream/45">
            {INVESTIGATIONAL_NOTICE}
          </motion.p>
        </div>

        {/* orbit */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-gold-400/20 blur-[110px]" aria-hidden="true" />
          <HeroVisual />

          {/* hover hint */}
          <motion.p
            {...rise(1.1)}
            className="mt-2 flex items-center justify-center gap-2 text-xs font-medium text-cream/60"
          >
            <MousePointer2 className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
            Hover a body system to see how we may help support it
          </motion.p>

          {/* floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="absolute -bottom-2 left-1/2 hidden -translate-x-1/2 rounded-3xl border border-gold-300/30 bg-maroon-900/50 p-5 shadow-card backdrop-blur-md md:block"
          >
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-gold-300">Under one roof</p>
            <p className="mt-2 font-serif text-2xl leading-none text-cream">
              4 <span className="text-sm text-cream/70">specialities</span>
            </p>
            <p className="mt-2 text-[0.65rem] leading-relaxed text-cream/55">
              Stem Cell · Aesthetics<br />Genetics · Day Care
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#pillars-heading"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-cream/50 transition-colors hover:text-gold-300 lg:flex"
        animate={reduced ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to explore"
      >
        Scroll
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
