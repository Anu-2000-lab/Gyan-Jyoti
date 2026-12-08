import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Keyboard,
  MapPin,
  Menu,
  Phone,
  Target,
  X,
} from 'lucide-react';
import {
  ACADEMY_PROGRAMS,
  EXAM_TARGETS,
  METHOD_PILLARS,
  PROGRAM_TABS,
  ProgramCategory,
  READINESS_GOALS,
  STUDENT_STORIES,
  TICKER_BENCHMARKS,
} from './data/academyData';
import {
  AcademyLogoMark,
  GoalTrackDiagram,
  HeroStenotypeBackdrop,
  JyotiNagarTransitMap,
  PillarVisual,
} from './components/AcademyArtwork';
import { AnimatedCounter, RevealBlock } from './components/AnimatedCounter';

interface FormState {
  studentName: string;
  phone: string;
  program: string;
  timing: string;
}

interface FormErrors {
  studentName?: string;
  phone?: string;
  program?: string;
  timing?: string;
}

const BATCH_TIMINGS = [
  'Morning (7:00 AM – 10:00 AM)',
  'Late Morning (10:00 AM – 12:30 PM)',
  'Evening (3:30 PM – 6:00 PM)',
  'Late Evening (6:00 PM – 8:00 PM)',
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Live Speed & Accuracy Ticker
  const [tickerIndex, setTickerIndex] = useState(0);

  // Hero Interactive Goal Card
  const [activeGoalId, setActiveGoalId] = useState(READINESS_GOALS[0].id);

  // Program Catalog Filter Tabs
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('all');

  // Booking Form State
  const [formState, setFormState] = useState<FormState>({
    studentName: '',
    phone: '',
    program: ACADEMY_PROGRAMS[0].selectValue,
    timing: BATCH_TIMINGS[0],
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_BENCHMARKS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const activeGoal =
    READINESS_GOALS.find((g) => g.id === activeGoalId) ?? READINESS_GOALS[0];

  const activeTicker = TICKER_BENCHMARKS[tickerIndex];

  const filteredPrograms =
    activeCategory === 'all'
      ? ACADEMY_PROGRAMS
      : ACADEMY_PROGRAMS.filter((p) => p.categories.includes(activeCategory));

  const scrollToBooking = (preselectedProgram?: string) => {
    if (preselectedProgram) {
      setFormState((prev) => ({ ...prev, program: preselectedProgram }));
      setSubmittedRecord(null);
    }
    setMobileMenuOpen(false);
    const el = document.getElementById('book-trial');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};
    const trimmedName = formState.studentName.trim();
    const cleanedPhone = formState.phone.replace(/[\s\-()]/g, '');

    if (trimmedName.length < 2) {
      errors.studentName = 'Please enter the student name (at least 2 characters).';
    }

    if (!/^(\+91|0)?[6-9]\d{9}$|^0\d{10}$/.test(cleanedPhone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile or Delhi landline number.';
    }

    if (!formState.program) {
      errors.program = 'Please select a typing or shorthand program.';
    }

    if (!formState.timing) {
      errors.timing = 'Please choose your preferred batch slot.';
    }

    return errors;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setSubmittedRecord({
      ...formState,
      studentName: formState.studentName.trim(),
      phone: formState.phone.trim(),
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#1E293B] pb-16 md:pb-0">
      {/* 1. Top Announcement Bar (scrolls cleanly with page to keep mobile fixed chrome <= 15%) */}
      <div className="bg-[#0F172A] text-slate-200 border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="font-medium leading-snug text-slate-200">
            <span className="font-semibold text-[#F59E0B]">2026 Stenographer &amp; Typist Skill Batches Open</span>
            <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
            <span>Daily Guided Speed &amp; Accuracy Sessions in Jyoti Nagar, Delhi</span>
            <span className="hidden sm:inline">
              <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
              Free Skill Assessment
            </span>
          </p>
          <a
            href="tel:09971702959"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <Phone className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
            <span className="tabular-nums">09971702959</span>
          </a>
        </div>
      </div>

      {/* 2. Sticky Glassmorphism Navbar (Strict 3-Zone Top Bar Contract) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#F8FAFC]/90 backdrop-blur-md border-slate-200/90 shadow-sm'
            : 'bg-[#F8FAFC]/95 border-slate-200'
        }`}
      >
        <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <AcademyLogoMark className="h-8 w-8 md:h-9 md:w-9 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
              Gyan Jyoti Academy
            </span>
          </a>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#programs"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Programs
            </a>
            <a
              href="#method"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Accuracy System
            </a>
            <a
              href="#exam-targets"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Exam Targets
            </a>
            <a
              href="#reviews"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Reviews
            </a>
            <a
              href="#visit"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Visit Jyoti Nagar
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToBooking()}
              className="hidden md:inline-flex items-center justify-center rounded-md bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              Book Free Trial
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center rounded-md border border-slate-300 bg-white p-2 text-[#1E293B] hover:bg-slate-100 min-h-[40px] min-w-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-md">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[
                { href: '#programs', label: 'Programs' },
                { href: '#method', label: 'Speed & Accuracy System' },
                { href: '#exam-targets', label: 'Exam Targets' },
                { href: '#reviews', label: 'Student Reviews' },
                { href: '#visit', label: 'Visit Jyoti Nagar' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-slate-100 min-h-[44px]"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
                <a
                  href="tel:09971702959"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-[#1E293B] min-h-[44px]"
                >
                  <Phone className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                  <span>09971702959</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToBooking()}
                  className="inline-flex items-center justify-center rounded-md bg-[#DC2626] px-3 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                >
                  Book Free Trial
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* 3. Hero Section (2-Column Desktop / Stacked Mobile) */}
        <section className="relative overflow-hidden bg-[#1E293B] text-[#F8FAFC] border-b border-slate-800">
          <HeroStenotypeBackdrop />

          <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
              {/* Hero Left Column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F59E0B]">
                    Jyoti Nagar, East Delhi
                    <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
                    Typing &amp; Shorthand Specialists
                  </p>

                  <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white">
                    Build Unshakable Speed &amp; Exam-Grade Accuracy in Typing and Shorthand
                  </h1>

                  <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                    Structured offline training in Jyoti Nagar for SSC Stenographer, DSSSB, Court
                    PA, and Clerical skill tests. Master English touch typing, Hindi Kruti Dev &amp;
                    Mangal layouts, and Pitman shorthand dictation without sloppy habits.
                  </p>

                  {/* Hero CTAs */}
                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <a
                      href="#programs"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#DC2626] px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Explore Programs</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="tel:09971702959"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-500 bg-slate-800/70 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-slate-700/80 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                    >
                      <Phone className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                      <span className="font-mono tabular-nums">Call 09971702959</span>
                    </a>
                  </div>
                </div>

                {/* Live Speed & Accuracy Ticker */}
                <div className="mt-10 rounded-lg border border-slate-700/90 bg-[#0F172A]/90 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#F59E0B]">
                      <Target className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Exam Benchmark Ticker</span>
                    </div>
                    <div className="flex items-center gap-1.5" role="tablist" aria-label="Select exam benchmark">
                      {TICKER_BENCHMARKS.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTickerIndex(idx)}
                          aria-label={`Show ${item.track} benchmark`}
                          aria-selected={idx === tickerIndex}
                          role="tab"
                          className={`h-2 rounded-sm transition-all cursor-pointer ${
                            idx === tickerIndex
                              ? 'w-6 bg-[#DC2626]'
                              : 'w-2.5 bg-slate-600 hover:bg-slate-500'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 min-h-[48px] flex flex-col justify-center">
                    <div
                      key={activeTicker.id}
                      className="transition-opacity duration-200"
                    >
                      <p className="font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                        <span className="text-[#F59E0B]">{activeTicker.track}:</span>{' '}
                        {activeTicker.metric}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
                        {activeTicker.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Right Column: Interactive Skill Readiness & WPM Goal Card */}
              <div className="lg:col-span-5 flex">
                <div className="flex w-full flex-col justify-between rounded-xl border border-slate-700 bg-[#152033] p-5 sm:p-6 shadow-xl">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                        Skill Readiness &amp; WPM Goal Planner
                      </h2>
                      <Keyboard className="h-5 w-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-slate-300">
                      Choose your target exam or stage to preview recommended daily practice &amp; speed benchmarks.
                    </p>

                    {/* Goal Toggle Buttons */}
                    <div
                      className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2"
                      role="tablist"
                      aria-label="Skill goal selector"
                    >
                      {READINESS_GOALS.map((goal) => {
                        const isActive = goal.id === activeGoal.id;
                        return (
                          <button
                            key={goal.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveGoalId(goal.id)}
                            className={`rounded-md border px-3 py-2.5 text-left text-xs font-semibold transition-colors min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                              isActive
                                ? 'border-[#DC2626] bg-[#DC2626] text-white'
                                : 'border-slate-700 bg-[#0F172A]/80 text-slate-300 hover:border-slate-500 hover:text-white'
                            }`}
                          >
                            <span className="block truncate">{goal.shortLabel}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic Goal Specs */}
                    <div className="mt-5 space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-lg border border-slate-700/80 bg-[#0F172A] p-3">
                          <div className="text-[11px] font-mono text-slate-400">Target Speed</div>
                          <div className="mt-1 font-mono text-base sm:text-lg font-bold text-white tabular-nums">
                            {activeGoal.targetSpeed}
                          </div>
                        </div>
                        <div className="rounded-lg border border-slate-700/80 bg-[#0F172A] p-3">
                          <div className="text-[11px] font-mono text-slate-400">Accuracy Floor</div>
                          <div className="mt-1 font-mono text-base sm:text-lg font-bold text-[#F59E0B] tabular-nums">
                            {activeGoal.targetAccuracy}
                          </div>
                        </div>
                      </div>

                      <GoalTrackDiagram
                        mode={activeGoal.visualMode}
                        highlights={activeGoal.keyHighlight}
                      />

                      <div className="space-y-2 border-t border-slate-700/80 pt-3.5 text-xs sm:text-sm">
                        <div>
                          <span className="font-semibold text-slate-200">Exam Format: </span>
                          <span className="text-slate-300">{activeGoal.dictationOrLayout}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-200">Daily Lab Split: </span>
                          <span className="text-slate-300">{activeGoal.practiceStructure}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-200">Batch Options: </span>
                          <span className="text-slate-300">{activeGoal.batchOptions}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToBooking(activeGoal.programValue)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#F59E0B]/60 bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                  >
                    <span>Book Free Skill Check for This Track</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Animated Stat Counters Strip */}
        <section aria-label="Academy performance benchmarks" className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
              <div className="border-b border-slate-200 pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#1E293B] tabular-nums">
                  <AnimatedCounter end={98} suffix="%+" />
                </div>
                <div className="mt-1 text-sm font-semibold text-[#1E293B]">Target Accuracy</div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Error-controlled typing &amp; clean transcription
                </p>
              </div>

              <div className="border-b border-slate-200 pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#DC2626] tabular-nums">
                  <AnimatedCounter start={40} end={100} suffix=" WPM" />
                </div>
                <div className="mt-1 text-sm font-semibold text-[#1E293B]">Steno Dictation Goal</div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Graded 60, 80 &amp; 100 WPM SSC Grade C/D audio
                </p>
              </div>

              <div className="lg:border-r lg:border-slate-200 lg:pr-6">
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#B45309] tabular-nums">
                  <AnimatedCounter start={15} end={50} suffix="+ WPM" />
                </div>
                <div className="mt-1 text-sm font-semibold text-[#1E293B]">Touch Typing Speed</div>
                <p className="mt-0.5 text-xs text-slate-600">
                  English QWERTY, Kruti Dev &amp; Mangal Inscript
                </p>
              </div>

              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#1E293B]">
                  Jyoti Nagar
                </div>
                <div className="mt-1 text-sm font-semibold text-[#1E293B]">
                  Daily Guided Practice
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Dedicated East Delhi lab · Mon–Sat batches
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Interactive Program Catalog (Filterable Tabs) */}
        <section id="programs" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <RevealBlock>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold text-[#B45309]">
                  Training Programs · Offline Lab at Jyoti Nagar
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B]">
                  Structured Courses Built for Speed Thresholds &amp; Exam Evaluation
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-slate-600">
                Every learner starts with a short baseline speed and finger-placement check so we
                place you in the exact batch level you need.
              </p>
            </div>
          </RevealBlock>

          {/* Filter Tabs with Animated Active Pill Indicator */}
          <div
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1.5 w-fit max-w-full"
            role="tablist"
            aria-label="Filter training programs"
          >
            {PROGRAM_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-[#1E293B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProgramTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#1E293B]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Program Cards Grid */}
          <RevealBlock delayMs={60}>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPrograms.map((program) => (
                <motion.article
                  key={program.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="flex w-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-shadow duration-200 hover:shadow-md"
                >
                  <div>
                    {/* Zero-pill clean unboxed metadata line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono font-semibold text-[#B45309]">
                        {program.benchmark}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{program.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{program.mode}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#1E293B]">
                      {program.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {program.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {program.focusAreas.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToBooking(program.selectValue)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#1E293B] hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white transition-colors min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                  >
                    <span>Enquire Batch &amp; Timings</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.article>
              ))}
            </div>
          </RevealBlock>
        </section>

        {/* 5. "How Gyan Jyoti Builds Speed Without Sloppiness" (4-Pillar Bento Grid) */}
        <section id="method" className="border-y border-slate-200 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealBlock>
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold text-[#DC2626]">
                  Training Methodology
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B]">
                  How Gyan Jyoti Builds Speed Without Sloppiness
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  Random typing tests only reinforce bad finger habits. Our 4-stage lab discipline
                  builds mechanical accuracy first so your net WPM holds steady under exam stress.
                </p>
              </div>
            </RevealBlock>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {METHOD_PILLARS.map((pillar, idx) => (
                <RevealBlock
                  key={pillar.number}
                  delayMs={idx * 75}
                  className={pillar.spanClass}
                >
                  <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-sm font-bold text-[#DC2626]">
                          {pillar.number}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {pillar.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#1E293B]">
                        {pillar.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-4">
                      <PillarVisual type={pillar.visualType} />
                      <p className="font-mono text-xs font-semibold text-[#B45309]">
                        {pillar.metricNote}
                      </p>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Exam Targets & Student Progress Highlights (Claim-to-Proof Adjacent) */}
        <section id="exam-targets" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <RevealBlock>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold text-[#B45309]">
                  Government Skill Test Alignment
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B]">
                  Calibrated for Delhi &amp; Central Exam Standards
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Practice passages, dictation speeds, and mistake audits mirror real recruitment
                skill tests.
              </p>
            </div>
          </RevealBlock>

          {/* Exam Target Rows */}
          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
              {EXAM_TARGETS.map((target, index) => (
                <div
                  key={target.code}
                  className={`p-6 ${index >= 2 ? 'md:border-t md:border-slate-200' : ''}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-wider text-[#DC2626]">
                      {target.code}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#1E293B] tabular-nums">
                      {target.requirement}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#1E293B]">
                    {target.examName}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{target.notes}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Student Feedback & Progress Highlights */}
          <div id="reviews" className="mt-16 pt-4">
            <RevealBlock>
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold text-[#DC2626]">
                  Student Progress Stories
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#1E293B]">
                  Consistent Correction Turns Beginners Into Confident Typists &amp; Stenographers
                </h2>
              </div>
            </RevealBlock>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {STUDENT_STORIES.map((story, idx) => (
                <RevealBlock key={story.id} delayMs={idx * 75} className="flex">
                  <figure className="flex w-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                    <div>
                      <div className="border-b border-slate-100 pb-3 text-xs font-mono">
                        <div className="text-slate-500">Before: {story.beforeMetric}</div>
                        <div className="mt-1 font-semibold text-[#B45309]">
                          Outcome: {story.outcomeMetric}
                        </div>
                      </div>
                      <blockquote className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                        &ldquo;{story.quote}&rdquo;
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 border-t border-slate-100 pt-4">
                      <div className="font-display text-base font-bold text-[#1E293B]">
                        {story.studentName}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {story.track}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{story.locality}</span>
                      </div>
                    </figcaption>
                  </figure>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Location & Free Assessment Booking Section */}
        <section
          id="visit"
          className="bg-[#1E293B] text-[#F8FAFC] border-t border-slate-800 py-16 lg:py-20"
        >
          <div id="book-trial" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Campus Details & Transit Card */}
              <div className="flex flex-col justify-between lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-mono font-semibold text-[#F59E0B]">
                    Visit Our East Delhi Lab
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                    Start With a Free 20-Minute Skill Check in Jyoti Nagar
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                    Walk in or reserve a seat to test your current typing WPM, accuracy percentage, or
                    shorthand reading speed and get an honest timeline for your target exam.
                  </p>

                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-white">Academy Address</dt>
                        <dd className="text-slate-300">
                          Gyan Jyoti Academy, Jyoti Nagar, Delhi (Accessible via Shahdara, Welcome
                          &amp; Maujpur–Babarpur corridor)
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-white">Lab Timings</dt>
                        <dd className="text-slate-300">
                          Mon–Sat: Morning (7:00 AM – 12:30 PM) &amp; Evening (3:30 PM – 8:00 PM)
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-white">Direct Enquiry Phone</dt>
                        <dd>
                          <a
                            href="tel:09971702959"
                            className="font-mono text-base font-bold text-white hover:text-[#F59E0B] underline underline-offset-4 decoration-slate-500 tabular-nums"
                          >
                            09971702959
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <JyotiNagarTransitMap />
              </div>

              {/* Right: Interactive Book a Free Trial / Skill Check Form */}
              <div className="lg:col-span-7 flex">
                <div className="flex w-full flex-col justify-center rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-[#1E293B] shadow-xl">
                  {submittedRecord ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                        <CheckCircle2
                          className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display text-lg font-bold">
                            Free Skill Check Request Recorded
                          </h3>
                          <p className="mt-1 text-sm text-emerald-900">
                            Thank you, <span className="font-semibold">{submittedRecord.studentName}</span>.
                            Your trial assessment preference has been noted.
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 text-sm">
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="text-slate-500">Program Interest</span>
                          <span className="font-semibold text-[#1E293B]">
                            {submittedRecord.program}
                          </span>
                        </div>
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="text-slate-500">Preferred Slot</span>
                          <span className="font-mono text-xs sm:text-sm font-semibold text-[#1E293B]">
                            {submittedRecord.timing}
                          </span>
                        </div>
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="text-slate-500">Callback Number</span>
                          <span className="font-mono font-semibold text-[#1E293B] tabular-nums">
                            {submittedRecord.phone}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600">
                        Need immediate batch seat confirmation today? Call our Jyoti Nagar desk
                        directly so we can keep a practice terminal ready for you.
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href="tel:09971702959"
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C] transition-colors min-h-[44px]"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>Call 09971702959 Now</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedRecord(null);
                            setFormState((prev) => ({ ...prev, studentName: '', phone: '' }));
                          }}
                          className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-slate-100 transition-colors min-h-[44px] cursor-pointer"
                        >
                          Book Another Enquiry
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} noValidate className="space-y-5">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E293B]">
                          Book a Free Trial / Skill Check
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          Reserve a guided typing or shorthand assessment slot at our Jyoti Nagar
                          center.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="student-name"
                            className="block text-sm font-semibold text-[#1E293B]"
                          >
                            Student Name
                          </label>
                          <input
                            id="student-name"
                            type="text"
                            value={formState.studentName}
                            onChange={(e) => {
                              setFormState((prev) => ({ ...prev, studentName: e.target.value }));
                              if (formErrors.studentName) {
                                setFormErrors((prev) => ({ ...prev, studentName: undefined }));
                              }
                            }}
                            placeholder="e.g. Aman Kumar"
                            aria-invalid={Boolean(formErrors.studentName)}
                            aria-describedby={formErrors.studentName ? 'student-name-error' : undefined}
                            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] placeholder:text-slate-400 min-h-[44px] focus:outline-none focus:ring-2 ${
                              formErrors.studentName
                                ? 'border-[#DC2626] focus:ring-[#DC2626]/30'
                                : 'border-slate-300 focus:border-[#1E293B] focus:ring-[#1E293B]/20'
                            }`}
                          />
                          {formErrors.studentName && (
                            <p
                              id="student-name-error"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{formErrors.studentName}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="student-phone"
                            className="block text-sm font-semibold text-[#1E293B]"
                          >
                            Phone Number
                          </label>
                          <input
                            id="student-phone"
                            type="tel"
                            inputMode="tel"
                            value={formState.phone}
                            onChange={(e) => {
                              setFormState((prev) => ({ ...prev, phone: e.target.value }));
                              if (formErrors.phone) {
                                setFormErrors((prev) => ({ ...prev, phone: undefined }));
                              }
                            }}
                            placeholder="e.g. 9876543210"
                            aria-invalid={Boolean(formErrors.phone)}
                            aria-describedby={formErrors.phone ? 'student-phone-error' : undefined}
                            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 font-mono text-sm text-[#1E293B] bg-[#F8FAFC] placeholder:font-sans placeholder:text-slate-400 min-h-[44px] focus:outline-none focus:ring-2 ${
                              formErrors.phone
                                ? 'border-[#DC2626] focus:ring-[#DC2626]/30'
                                : 'border-slate-300 focus:border-[#1E293B] focus:ring-[#1E293B]/20'
                            }`}
                          />
                          {formErrors.phone && (
                            <p
                              id="student-phone-error"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{formErrors.phone}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="program-interest"
                          className="block text-sm font-semibold text-[#1E293B]"
                        >
                          Program Interest
                        </label>
                        <select
                          id="program-interest"
                          value={formState.program}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, program: e.target.value }))
                          }
                          className="mt-1.5 block w-full rounded-md border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E293B] min-h-[44px] focus:border-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#1E293B]/20"
                        >
                          {ACADEMY_PROGRAMS.map((p) => (
                            <option key={p.id} value={p.selectValue}>
                              {p.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="batch-timing"
                          className="block text-sm font-semibold text-[#1E293B]"
                        >
                          Preferred Batch Timing
                        </label>
                        <div className="relative mt-1.5">
                          <select
                            id="batch-timing"
                            value={formState.timing}
                            onChange={(e) =>
                              setFormState((prev) => ({ ...prev, timing: e.target.value }))
                            }
                            className="block w-full rounded-md border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E293B] min-h-[44px] focus:border-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#1E293B]/20"
                          >
                            {BATCH_TIMINGS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#DC2626] px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#B91C1C] transition-colors min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                        >
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          <span>Confirm Free Trial Slot</span>
                        </button>
                        <span className="text-xs text-slate-500">
                          Zero trial fee · Mon–Sat lab access in Jyoti Nagar
                        </span>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 text-white">
                <AcademyLogoMark className="h-8 w-8" />
                <span className="font-display text-lg font-bold">Gyan Jyoti Academy</span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                Dedicated English &amp; Hindi typing, Pitman shorthand, and government skill test
                institute serving Jyoti Nagar, Shahdara, Welcome, and East Delhi aspirants.
              </p>
              <p className="mt-3 font-mono text-sm font-semibold text-white tabular-nums">
                Phone:{' '}
                <a href="tel:09971702959" className="text-[#F59E0B] hover:underline">
                  09971702959
                </a>
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-mono font-semibold text-slate-400">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#programs" className="hover:text-white transition-colors">
                    Training Programs
                  </a>
                </li>
                <li>
                  <a href="#method" className="hover:text-white transition-colors">
                    Speed &amp; Accuracy System
                  </a>
                </li>
                <li>
                  <a href="#exam-targets" className="hover:text-white transition-colors">
                    Exam Skill Targets
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Student Stories
                  </a>
                </li>
                <li>
                  <a href="#book-trial" className="hover:text-white transition-colors">
                    Book Free Trial
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-mono font-semibold text-slate-400">
                Core Batches
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>English Touch Typing (35–50+ WPM)</li>
                <li>Hindi Typing (Kruti Dev &amp; Mangal Inscript)</li>
                <li>English &amp; Hindi Pitman Shorthand (80–100 WPM)</li>
                <li>SSC Stenographer, DSSSB &amp; Court Skill Prep</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Gyan Jyoti Academy · Jyoti Nagar, Delhi</p>
            <p>Mon–Sat Guided Typing &amp; Shorthand Computer Lab</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar (< 768px, compact height <= 52px to keep total sticky chrome < 15%) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md px-3 py-1.5 md:hidden shadow-[0_-4px_12px_rgba(15,23,42,0.08)]">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
          <a
            href="tel:09971702959"
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#1E293B] min-h-[40px] whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
            <span className="font-mono tabular-nums">Call 09971702959</span>
          </a>
          <button
            type="button"
            onClick={() => scrollToBooking()}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#DC2626] px-3 py-2 text-xs font-bold text-white min-h-[40px] whitespace-nowrap cursor-pointer"
          >
            <span>Book Free Trial</span>
          </button>
        </div>
      </div>
    </div>
  );
}
