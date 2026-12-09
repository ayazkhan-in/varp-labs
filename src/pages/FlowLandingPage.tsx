import { memo, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import flowLogoBlack from '../../assets/flow/flow-logo-black.png';
import flowLogoWhite from '../../assets/flow/flow-logo-white.png';
import wallpaperLight from '../../assets/flow/wallpaper-light.jpg';
import wallpaperDark from '../../assets/flow/wallpaper-dark.jpg';
import './flow.css';

interface FlowLandingPageProps {
  onBackHome: () => void;
}

type HeroScriptId = 'camera' | 'walkthrough' | 'lecture';
type DemoPresetId = 'camera' | 'walkthrough' | 'lecture';
type PlaybackMode = 'voice' | 'manual';
type NotchTheme = 'dark' | 'light';

const DIRECT_INSTALLER_URL =
  'https://github.com/ayazkhan-in/flow/releases/download/v1.0.0/Flow.Setup.1.0.0.exe';
const PORTABLE_EXE_URL =
  'https://github.com/ayazkhan-in/flow/releases/download/v1.0.0/Flow.1.0.0.exe';

const HERO_SCRIPTS: Record<
  HeroScriptId,
  {
    title: string;
    wordsCount: string;
    time: string;
    paragraphs: string[];
    notchText: string;
  }
> = {
  camera: {
    title: 'Camera Intro',
    wordsCount: '64 words',
    time: '~0 min 24 sec',
    paragraphs: [
      'Welcome to Flow. Keep every talking point anchored right beneath your webcam so you never glance down during a take.',
      'As you speak, Flow moves forward offline at your natural rhythm and stays hidden from every screen recording.',
    ],
    notchText:
      'Welcome to Flow. Keep every talking point anchored right below your camera so every take stays natural, clear, and completely on pace.',
  },
  walkthrough: {
    title: 'Product Walkthrough',
    wordsCount: '58 words',
    time: '~0 min 22 sec',
    paragraphs: [
      'Today I want to show you our latest desktop release. Notice how we can walk through the dashboard while speaking straight to the lens.',
      'Everything in the notch stays invisible to your viewers in Zoom and OBS.',
    ],
    notchText:
      'Today I want to walk you through our latest desktop release while speaking straight into the camera with zero screen clutter.',
  },
  lecture: {
    title: 'Course Lecture',
    wordsCount: '54 words',
    time: '~0 min 20 sec',
    paragraphs: [
      'In this module we cover three habits of confident camera delivery: steady eye line, intentional pauses, and clear structure.',
    ],
    notchText:
      'In this module we cover three habits of confident camera delivery: steady eye line, intentional pauses, and clear structure.',
  },
};

const DEMO_PRESETS: Record<DemoPresetId, { label: string; text: string }> = {
  camera: {
    label: 'Camera Intro',
    text: 'Welcome to Flow. Keep every talking point docked right beneath your webcam so every take stays natural, clear, and on pace.',
  },
  walkthrough: {
    label: 'Product Demo',
    text: 'Today I am walking through our desktop release directly into the lens, with offline voice following and zero second-monitor glances.',
  },
  lecture: {
    label: 'Class Lecture',
    text: 'Before we open the dataset, notice how keeping your key points beside the camera keeps the whole explanation conversational.',
  },
};

// 7 mixed-script arched lines (Japanese, Spanish, Hindi, English, Chinese, Korean, French)
// English sits in the center between Hindi, Chinese, and Korean for clean script contrast
const ARCH_LINES = [
  {
    id: 'fl-arch-1',
    d: 'M -280 105 Q 720 -35 1720 105',
    dirClass: 'fl-arch-drift-r',
    splashDir: 'is-from-left',
    words: ['こんにちは、', 'カメラを', '見ながら', '自然な', 'ペースで', '話せます。', 'Flow'],
  },
  {
    id: 'fl-arch-2',
    d: 'M -280 225 Q 720 85 1720 225',
    dirClass: 'fl-arch-drift-l',
    splashDir: 'is-from-right',
    words: ['Mantén', 'cada', 'idea', 'frente', 'a', 'la', 'cámara', 'sin', 'perder', 'naturalidad.'],
  },
  {
    id: 'fl-arch-3',
    d: 'M -280 345 Q 720 205 1720 345',
    dirClass: 'fl-arch-drift-r',
    splashDir: 'is-from-left',
    words: ['कैमरे', 'के', 'सामने', 'बिना', 'रुके', 'सहजता', 'से', 'अपनी', 'बात', 'रखें।'],
  },
  {
    id: 'fl-arch-4',
    d: 'M -280 465 Q 720 325 1720 465',
    dirClass: 'fl-arch-drift-l',
    splashDir: 'is-from-right',
    words: ['Welcome', 'to', 'Flow.', 'Keep', 'every', 'word', 'anchored', 'on', 'camera.'],
  },
  {
    id: 'fl-arch-5',
    d: 'M -280 585 Q 720 445 1720 585',
    dirClass: 'fl-arch-drift-r',
    splashDir: 'is-from-left',
    words: ['欢迎使用', 'Flow，', '在镜头前', '自然流畅地', '阅读', '每一段', '讲稿。'],
  },
  {
    id: 'fl-arch-6',
    d: 'M -280 705 Q 720 565 1720 705',
    dirClass: 'fl-arch-drift-l',
    splashDir: 'is-from-right',
    words: ['카메라를', '보며', '자연스러운', '속도로', '대사를', '읽어', '내려가세요.'],
  },
  {
    id: 'fl-arch-7',
    d: 'M -280 825 Q 720 685 1720 825',
    dirClass: 'fl-arch-drift-r',
    splashDir: 'is-from-left',
    words: ['Gardez', 'vos', 'notes', 'près', 'de', 'l’objectif', 'pendant', 'toute', 'la', 'séance.'],
  },
];

const USE_CASES = [
  {
    title: 'Content Creators',
    copy: 'Film YouTube videos, tutorials, and short-form clips straight into the camera without memorizing scripts or cutting mid-sentence.',
  },
  {
    title: 'Presenters & Founders',
    copy: 'Lead product demos, investor updates, and live webinars with talking points right below the lens and invisible on shared screens.',
  },
  {
    title: 'Students & Educators',
    copy: 'Deliver recorded lectures, thesis presentations, and spoken assignments with natural eye contact and steady WPM pacing.',
  },
  {
    title: 'Remote Teams',
    copy: 'Keep call outlines, customer notes, and onboarding steps docked quietly above your meeting window on every call.',
  },
];

const FAQS = [
  {
    q: 'How does Voice Follow track my speech without internet?',
    a: 'Flow runs an on-device speech recognition and voice-activity engine locally on your computer. Your microphone audio never leaves your machine and works offline.',
  },
  {
    q: 'Can my audience see Flow in Zoom, Google Meet, or OBS?',
    a: 'No. Flow uses native Windows capture exclusion (WDA_EXCLUDEFROMCAPTURE), keeping the teleprompter window hidden from screen shares, video calls, and screen recordings.',
  },
  {
    q: 'Can I customize the notch size and transparency?',
    a: 'Yes. You can adjust width (380px to 900px), height, font size, line height, opacity, and switch between Light and Dark themes to match your display.',
  },
  {
    q: 'What keyboard shortcuts control playback during a recording?',
    a: 'Press Space to play or pause, Up and Down arrows to speed up or slow down scrolling, and Esc to close the teleprompter notch immediately.',
  },
  {
    q: 'Which Windows versions are supported?',
    a: 'Flow runs on Windows 10 and Windows 11 (64-bit) and is available as a standard Windows installer (Flow.Setup.1.0.0.exe) or a portable executable.',
  },
];

function WindowsIcon() {
  return (
    <svg className="fl-win-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M1 2.5L7.5 1.6V7.5H1V2.5ZM8.5 1.45L15 0.5V7.5H8.5V1.45ZM1 8.5H7.5V14.4L1 13.5V8.5ZM8.5 8.5H15V15.5L8.5 14.55V8.5Z" />
    </svg>
  );
}

function WindowControls({ className = '' }: { className?: string }) {
  return (
    <div className={`fl-win-controls ${className}`.trim()} aria-hidden="true">
      <span className="fl-win-btn">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M2 6h8" />
        </svg>
      </span>
      <span className="fl-win-btn">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="2.2" y="2.2" width="7.6" height="7.6" rx="1" />
        </svg>
      </span>
      <span className="fl-win-btn">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
        </svg>
      </span>
    </div>
  );
}

// Isolated memoized backdrop: GPU CSS keyframes handle splash slide-in, fade down, and drift
// Word tick pauses automatically when hero is offscreen or tab is hidden
const HeroArchedBackdrop = memo(function HeroArchedBackdrop() {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const [archTick, setArchTick] = useState<number>(0);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 640px)').matches
    ) {
      return;
    }
    let inView = true;
    const node = backdropRef.current;
    const io =
      node && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              inView = Boolean(entry?.isIntersecting);
            },
            { threshold: 0.01 }
          )
        : null;
    if (io && node) io.observe(node);

    const timer = window.setInterval(() => {
      if (!inView || document.hidden) return;
      setArchTick((t) => (t + 1) % 60);
    }, 560);

    return () => {
      window.clearInterval(timer);
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={backdropRef} className="fl-hero-backdrop" aria-hidden="true">
      <svg
        className="fl-backdrop-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMin slice"
        focusable="false"
      >
        <defs>
          <radialGradient id="fl-center-fade" cx="50%" cy="52%" r="58%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </radialGradient>
          <radialGradient id="fl-scrim-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0e52e0" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#0e52e0" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#0e52e0" stopOpacity="0" />
          </radialGradient>
          <mask id="fl-arch-mask">
            <rect x="0" y="0" width="1440" height="900" fill="url(#fl-center-fade)" />
          </mask>
          {ARCH_LINES.map((line) => (
            <path key={line.id} id={line.id} d={line.d} />
          ))}
        </defs>

        <g mask="url(#fl-arch-mask)">
          {ARCH_LINES.map((line, lineIdx) => {
            const activeWordIdx = (archTick + lineIdx * 2) % line.words.length;
            return (
              <g
                key={line.id}
                className={`fl-arch-splash-row ${line.splashDir}`}
                style={{ animationDelay: `${lineIdx * 48}ms` }}
              >
                <g className={line.dirClass}>
                  <text className="fl-arch-text">
                    <textPath href={`#${line.id}`} startOffset="50%" textAnchor="middle">
                      {line.words.map((w, wIdx) => (
                        <tspan
                          key={wIdx}
                          className={`fl-arch-word ${wIdx === activeWordIdx ? 'is-lit' : ''}`}
                        >
                          {w}{' '}
                        </tspan>
                      ))}
                    </textPath>
                  </text>
                </g>
              </g>
            );
          })}
        </g>

        <ellipse
          className="fl-hero-center-scrim"
          cx="720"
          cy="455"
          rx="620"
          ry="370"
          fill="url(#fl-scrim-grad)"
        />
      </svg>
    </div>
  );
});

export default function FlowLandingPage({ onBackHome }: FlowLandingPageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [heroScriptId, setHeroScriptId] = useState<HeroScriptId>('camera');
  const [heroWordIndex, setHeroWordIndex] = useState<number>(3);
  const [heroScrollY, setHeroScrollY] = useState<number>(0);

  const [presetId, setPresetId] = useState<DemoPresetId>('camera');
  const [scriptText, setScriptText] = useState<string>(DEMO_PRESETS.camera.text);
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [mode, setMode] = useState<PlaybackMode>('voice');
  const [theme, setTheme] = useState<NotchTheme>('light');
  const [wpm, setWpm] = useState<number>(165);
  const [audienceView, setAudienceView] = useState<boolean>(false);
  const [showEditor, setShowEditor] = useState<boolean>(false);
  const [scrollOffsetY, setScrollOffsetY] = useState<number>(0);

  const [captureSplit, setCaptureSplit] = useState<number>(52);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileDownloadPrompt, setMobileDownloadPrompt] = useState<{
    url: string;
    filename: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    if (!mobileDownloadPrompt) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDownloadPrompt(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileDownloadPrompt]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    root.classList.add('fl-anim');

    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-fl-reveal]'));
    const io = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.transitionDelay = `${Math.min(batchIdx * 65, 260)}ms`;
            el.classList.add('is-in');
            io.unobserve(el);
            batchIdx += 1;
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );

    const revealVisibleNow = () => {
      const vh = window.innerHeight;
      const nearBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 60;
      let initIdx = 0;
      els.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        const rect = el.getBoundingClientRect();
        if (nearBottom || rect.top < vh * 0.98) {
          el.style.transitionDelay = `${Math.min(initIdx * 60, 240)}ms`;
          el.classList.add('is-in');
          io.unobserve(el);
          initIdx += 1;
        }
      });
    };

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
        el.classList.add('is-in');
      } else {
        io.observe(el);
      }
    });

    const isPhone = window.matchMedia('(max-width: 640px)').matches;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!isPhone) {
          const p = Math.min(1, Math.max(0, window.scrollY / 820));
          root.style.setProperty('--fl-hero-scroll', p.toFixed(4));
        }
        revealVisibleNow();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const heroScript = HERO_SCRIPTS[heroScriptId];
  const heroWords = useMemo(
    () => heroScript.notchText.trim().split(/\s+/).filter(Boolean),
    [heroScript.notchText]
  );

  useEffect(() => {
    setHeroWordIndex(0);
    setHeroScrollY(0);
  }, [heroScriptId]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || heroWords.length === 0) return;
    const timer = window.setInterval(() => {
      if (document.hidden || window.scrollY > 980) return;
      setHeroWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 420);
    return () => window.clearInterval(timer);
  }, [heroWords.length]);

  useEffect(() => {
    const activeEl = heroWordRefs.current[heroWordIndex];
    if (!activeEl) {
      setHeroScrollY((prev) => (prev === 0 ? prev : 0));
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      const next = Math.max(0, activeEl.offsetTop - 22);
      setHeroScrollY((prev) => (prev === next ? prev : next));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [heroWordIndex, heroScriptId]);

  const words = useMemo(() => scriptText.trim().split(/\s+/).filter(Boolean), [scriptText]);

  useEffect(() => {
    if (words.length === 0) setCurrentWordIndex(0);
    else if (currentWordIndex >= words.length) setCurrentWordIndex(0);
  }, [words.length, currentWordIndex]);

  useEffect(() => {
    if (!isPlaying || words.length === 0) return;
    const intervalMs = Math.max(200, Math.round((60 / wpm) * 1000));
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, wpm, words.length]);

  useEffect(() => {
    const activeEl = wordRefs.current[currentWordIndex];
    if (!activeEl) {
      setScrollOffsetY((prev) => (prev === 0 ? prev : 0));
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      const next = Math.max(0, activeEl.offsetTop - 24);
      setScrollOffsetY((prev) => (prev === next ? prev : next));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [currentWordIndex, scriptText]);

  const remainingWords = Math.max(0, words.length - currentWordIndex);
  const secondsLeft = Math.ceil((remainingWords / wpm) * 60);
  const formattedTimeLeft = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')} left`;

  const heroRemaining = Math.max(0, heroWords.length - heroWordIndex);
  const heroSecs = Math.ceil((heroRemaining / 155) * 60);
  const heroTimeLeft = `0:${String(heroSecs).padStart(2, '0')} left`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadClick = (
    e: MouseEvent<HTMLAnchorElement>,
    url: string,
    filename: string,
    label: string
  ) => {
    if (window.matchMedia('(max-width: 640px)').matches) {
      e.preventDefault();
      setMobileDownloadPrompt({ url, filename, label });
    }
  };

  return (
    <div ref={pageRef} className="flow-page">
      {/* SECTION 1: HERO */}
      <section id="hero" className="fl-hero-shell">
        <HeroArchedBackdrop />

        <header className="fl-header">
          <div className="fl-nav-pill">
            <a href="#hero" className="fl-brand-link" aria-label="Flow home">
              <img
                src={flowLogoBlack}
                width={777}
                height={339}
                alt="Flow"
                className="fl-brand-logo"
                fetchPriority="high"
                decoding="async"
              />
            </a>
            <nav className="fl-nav-links" aria-label="Primary navigation">
              <a href="#demo" className="fl-nav-link">
                Live Notch
              </a>
              <a href="#how-it-works" className="fl-nav-link">
                How it works
              </a>
              <a href="#use-cases" className="fl-nav-link">
                Use cases
              </a>
              <a href="#faq" className="fl-nav-link">
                FAQ
              </a>
            </nav>
            <a
              href={DIRECT_INSTALLER_URL}
              download="Flow.Setup.1.0.0.exe"
              onClick={(e) =>
                handleDownloadClick(
                  e,
                  DIRECT_INSTALLER_URL,
                  'Flow.Setup.1.0.0.exe',
                  'Flow Installer (.exe)'
                )
              }
              className="fl-btn fl-btn-blue"
            >
              <WindowsIcon />
              Download for Windows
            </a>
          </div>
        </header>

        <div className="fl-wrap fl-hero-center">
          <h1 className="fl-hero-title">
            <span className="fl-line-mask">
              <span className="fl-line-inner">Speak naturally.</span>
            </span>
            <span className="fl-line-mask">
              <span className="fl-line-inner fl-line-inner-2">Read right on camera.</span>
            </span>
          </h1>
          <p className="fl-hero-lead">
            A lightweight desktop teleprompter near your camera area. Follow your script by voice or manual scroll, invisible to your audience.
          </p>
          <div className="fl-hero-actions">
            <a
              href={DIRECT_INSTALLER_URL}
              download="Flow.Setup.1.0.0.exe"
              onClick={(e) =>
                handleDownloadClick(
                  e,
                  DIRECT_INSTALLER_URL,
                  'Flow.Setup.1.0.0.exe',
                  'Flow Installer (.exe)'
                )
              }
              className="fl-btn fl-btn-white"
            >
              <WindowsIcon />
              Download for Windows
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('demo')}
              className="fl-btn fl-btn-glass"
            >
              Try live notch
            </button>
          </div>
        </div>

        {/* Center Laptop Top Cropped Cleanly Behind the Arch */}
        <div className="fl-wrap fl-hero-stage-outer">
          <div data-ui="hero-stage">
            <img
              src={wallpaperLight}
              width={1280}
              height={800}
              alt=""
              aria-hidden="true"
              className="fl-stage-wallpaper"
              decoding="async"
            />
            <div className="fl-app-frame">
              <aside className="fl-app-side">
                <img
                  src={flowLogoBlack}
                  width={777}
                  height={339}
                  alt="Flow editor sidebar mark"
                  className="fl-app-side-logo"
                  decoding="async"
                />
                <div className="fl-side-item is-active">Script</div>
                <div className="fl-side-item">Settings</div>
                <div className="fl-side-heading">Scripts</div>
                {(Object.keys(HERO_SCRIPTS) as HeroScriptId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setHeroScriptId(id)}
                    className={`fl-side-btn ${heroScriptId === id ? 'is-active' : ''}`}
                  >
                    {HERO_SCRIPTS[id].title}
                  </button>
                ))}
              </aside>

              <div className="fl-app-center">
                <div className="fl-center-top-row">
                  <img
                    src={flowLogoBlack}
                    width={777}
                    height={339}
                    alt=""
                    aria-hidden="true"
                    className="fl-mobile-app-logo"
                    decoding="async"
                  />
                  {/* Enlarged Animated Teleprompter Notch (no camera dot inside) */}
                  <div className="fl-hero-notch-pill">
                    <div className="fl-hero-notch-viewport">
                      <div
                        className="fl-hero-notch-words"
                        style={{ transform: `translateY(-${heroScrollY}px)` }}
                      >
                        {heroWords.map((word, idx) => (
                          <span
                            key={`${idx}-${word}`}
                            ref={(el) => {
                              heroWordRefs.current[idx] = el;
                            }}
                            className={`fl-hn-word ${
                              idx < heroWordIndex
                                ? 'is-past'
                                : idx === heroWordIndex
                                  ? 'is-now'
                                  : ''
                            }`}
                          >
                            {word}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="fl-hero-notch-bar">
                      <span className="fl-notch-badge">
                        <span className="fl-dot" />
                        Voice Follow · Listening
                      </span>
                      <span className="fl-eq" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </span>
                      <span>{heroTimeLeft}</span>
                    </div>
                  </div>
                  <WindowControls className="fl-center-win-controls" />
                </div>

                <div className="fl-app-main">
                  <div className="fl-doc-title">{heroScript.title}</div>
                  <div className="fl-doc-chips">
                    <span className="fl-doc-chip">{heroScript.wordsCount}</span>
                    <span className="fl-doc-chip">{heroScript.time}</span>
                    <span className="fl-doc-chip">155 WPM</span>
                  </div>
                  <div className="fl-doc-copy">
                    {heroScript.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="fl-app-right">
                <WindowControls className="fl-right-win-controls" />
                <div className="fl-start-stage">
                  <button
                    type="button"
                    onClick={() => scrollToSection('demo')}
                    className="fl-start-pill"
                  >
                    Start Teleprompter
                    <kbd>Space</kbd>
                  </button>
                  <span className="fl-start-ripple" aria-hidden="true" />
                  <svg
                    className="fl-demo-cursor"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M24.2 8.5C21.6 8.5 19.7 10.7 20.1 13.3L22.4 28.4L17.4 24.4C15.2 22.7 12.1 23.1 10.6 25.4C9.2 27.6 9.8 30.6 12 32.1L22.3 39.4C24.2 40.7 25.5 42.8 25.9 45.1L26.5 48.8C26.7 50.1 27.8 51 29.1 51H43.2C44.7 51 45.9 49.9 46.1 48.4L47.9 35.6C48.4 31.8 45.8 28.3 42.1 27.7C41.7 25.4 39.8 23.7 37.5 23.6C36.6 21.8 34.8 20.7 32.8 20.7C31.7 20.7 30.7 21.1 29.9 21.7L28.5 12.5C28.1 10.2 26.4 8.5 24.2 8.5Z"
                      fill="#ffffff"
                      stroke="#0f172a"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M30.5 34.5V43.5M36 34.5V43.5M41.5 34.5V43.5"
                      stroke="#0f172a"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="fl-right-row">
                  <span>Scroll Speed</span>
                  <span>155 WPM</span>
                </div>
                <div className="fl-right-slider" aria-hidden="true">
                  <span />
                </div>
                <div className="fl-right-keys">
                  <div className="fl-key-row">
                    <span>Play / Pause</span>
                    <span>Space</span>
                  </div>
                  <div className="fl-key-row">
                    <span>Speed</span>
                    <span>↑ / ↓</span>
                  </div>
                  <div className="fl-key-row">
                    <span>Exit</span>
                    <span>Esc</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* Tall arch hiding bottom corners of the hero desktop window */}
        <svg
          className="fl-arch-divider fl-arch-hero-cut"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 96 Q720 -10 1440 96 L1440 98 L0 98 Z" fill="#eef3f9" />
        </svg>
      </section>

      {/* SECTION 2: CLEAN DAYLIGHT TRY THE NOTCH STUDIO */}
      <section id="demo" className="fl-demo-section">
        <div className="fl-wrap">
          <div className="fl-section-center-head">
            <h2 className="fl-section-title" data-fl-reveal>
              Try the notch near your camera.
            </h2>
            <p className="fl-section-sub" data-fl-reveal>
              Click any word to jump, switch between voice following and manual WPM, or toggle Audience View.
            </p>
          </div>

          <div data-ui="live-demo" data-fl-reveal>
            <div className="fl-studio-canvas" data-fl-reveal>
              <img
                src={theme === 'dark' ? wallpaperDark : wallpaperLight}
                width={1280}
                height={800}
                alt=""
                aria-hidden="true"
                className="fl-studio-bg"
                loading="lazy"
                decoding="async"
              />
              <div className="fl-studio-top-strip">
                <button
                  type="button"
                  onClick={() => setAudienceView((v) => !v)}
                  className={`fl-audience-switch ${audienceView ? 'is-on' : ''}`}
                >
                  {audienceView ? 'Audience View: Hidden' : 'Preview Audience View'}
                </button>

                <div
                  className={`fl-notch-widget ${theme === 'dark' ? 'is-dark' : 'is-light'} ${
                    audienceView ? 'is-hidden-audience' : ''
                  }`}
                  aria-live="polite"
                >
                  <div className="fl-notch-scroll-area">
                    <div
                      className="fl-notch-words"
                      style={{ transform: `translateY(-${scrollOffsetY}px)` }}
                    >
                      {words.map((word, idx) => (
                        <span
                          key={`${idx}-${word}`}
                          ref={(el) => {
                            wordRefs.current[idx] = el;
                          }}
                          onClick={() => setCurrentWordIndex(idx)}
                          className={`fl-word ${
                            idx < currentWordIndex
                              ? 'is-past'
                              : idx === currentWordIndex
                                ? 'is-now'
                                : ''
                          }`}
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="fl-notch-foot">
                    <div className="fl-notch-mode-label">
                      <span className="fl-dot" />
                      <span>
                        {!isPlaying
                          ? 'Paused'
                          : mode === 'voice'
                            ? 'Voice Follow'
                            : `Manual · ${wpm} WPM`}
                      </span>
                    </div>
                    <div className={`fl-eq ${!isPlaying ? 'is-paused' : ''}`} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="fl-time">{formattedTimeLeft}</div>
                  </div>
                </div>

                <WindowControls className="fl-studio-win-controls" />
              </div>

              <div className="fl-audience-pill">
                {audienceView
                  ? 'Capture Excluded active: your audience sees only your screen'
                  : 'Click any word above to jump, or adjust controls below'}
              </div>
            </div>

            <div className="fl-controls-bar" data-fl-reveal>
              <div className="fl-dock-group">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="fl-dock-btn is-primary"
                >
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentWordIndex(0);
                    setIsPlaying(true);
                  }}
                  className="fl-dock-btn"
                >
                  Reset
                </button>
              </div>

              <div className="fl-dock-group">
                <div className="fl-dock-seg" role="group" aria-label="Scroll mode">
                  <button
                    type="button"
                    onClick={() => setMode('voice')}
                    className={mode === 'voice' ? 'is-active' : ''}
                  >
                    Voice Follow
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('manual')}
                    className={mode === 'manual' ? 'is-active' : ''}
                  >
                    Manual
                  </button>
                </div>

                {mode === 'voice' ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (words.length === 0) return;
                      setCurrentWordIndex((prev) => (prev + 3) % words.length);
                      setIsPlaying(true);
                    }}
                    className="fl-dock-btn"
                  >
                    Speak phrase
                  </button>
                ) : (
                  <div className="fl-stepper">
                    <button
                      type="button"
                      aria-label="Slower WPM"
                      onClick={() => setWpm((v) => Math.max(90, v - 15))}
                    >
                      -
                    </button>
                    <span>{wpm} WPM</span>
                    <button
                      type="button"
                      aria-label="Faster WPM"
                      onClick={() => setWpm((v) => Math.min(240, v + 15))}
                    >
                      +
                    </button>
                  </div>
                )}

                <div className="fl-dock-seg" role="group" aria-label="Notch theme">
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={theme === 'light' ? 'is-active' : ''}
                  >
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={theme === 'dark' ? 'is-active' : ''}
                  >
                    Dark
                  </button>
                </div>
              </div>
            </div>

            <div className="fl-demo-presets-strip" data-fl-reveal>
              <div className="fl-preset-tabs" role="group" aria-label="Sample scripts">
                {(Object.keys(DEMO_PRESETS) as DemoPresetId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setPresetId(id);
                      setScriptText(DEMO_PRESETS[id].text);
                      setCurrentWordIndex(0);
                    }}
                    className={`fl-preset-tab ${presetId === id ? 'is-active' : ''}`}
                  >
                    {DEMO_PRESETS[id].label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowEditor((s) => !s)}
                className="fl-edit-toggle"
              >
                {showEditor ? 'Done editing' : 'Edit script'}
              </button>
            </div>

            {showEditor && (
              <input
                type="text"
                aria-label="Edit teleprompter script"
                className="fl-inline-editor"
                value={scriptText}
                onChange={(e) => {
                  setScriptText(e.target.value);
                  setCurrentWordIndex(0);
                }}
              />
            )}
          </div>
        </div>
      </section>

      {/* Arched transition from #eef3f9 into white Bento */}
      <svg
        className="fl-arch-divider"
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ backgroundColor: '#eef3f9' }}
      >
        <path d="M0 84 Q720 0 1440 84 L1440 86 L0 86 Z" fill="#ffffff" />
      </svg>

      {/* SECTION 3: ASYMMETRIC BENTO */}
      <section id="how-it-works" className="fl-bento-section">
        <div className="fl-wrap">
          <div className="fl-section-center-head">
            <h2 className="fl-section-title" data-fl-reveal>
              Simple on the surface.
              <br />
              Built for the lens.
            </h2>
          </div>

          <div className="fl-bento-grid">
            <article className="fl-bento-card fl-col-5" data-fl-reveal>
              <div>
                <h3 className="fl-bento-title">Tuned to your pace</h3>
                <p className="fl-bento-copy">
                  Switch between speech-following and manual WPM scroll with adjustable width and glass opacity.
                </p>
              </div>
              <div data-ui="bento-pace" data-fl-reveal>
                <img
                  src={wallpaperLight}
                  width={1280}
                  height={800}
                  alt=""
                  aria-hidden="true"
                  className="fl-bento-sky-bg"
                  loading="lazy"
                  decoding="async"
                />
                <div className="fl-glass-card-inner">
                  <div className="fl-metric-line">
                    <span>Scroll Pace</span>
                    <span className="fl-metric-val">155 WPM</span>
                  </div>
                  <div className="fl-bar-bg">
                    <span className="fl-bar-fill" style={{ width: '58%' }} />
                  </div>
                  <div className="fl-metric-line">
                    <span>Notch Opacity</span>
                    <span className="fl-metric-val">96%</span>
                  </div>
                  <div className="fl-bar-bg">
                    <span className="fl-bar-fill" style={{ width: '92%' }} />
                  </div>
                </div>
              </div>
            </article>

            <article className="fl-bento-card fl-col-7" data-fl-reveal>
              <div>
                <h3 className="fl-bento-title">Your script. Just for you.</h3>
                <p className="fl-bento-copy">
                  Drag the slider to compare your display against what Zoom, Google Meet, and OBS see.
                </p>
              </div>
              <div data-ui="bento-capture" data-fl-reveal>
                <span className="fl-cap-badge-left">Visible to you</span>
                <span className="fl-cap-badge-right">Invisible to others</span>

                <div className="fl-cap-layer">
                  <div className="fl-meet-mock">
                    <div className="fl-meet-tile">Speaker camera</div>
                    <div className="fl-meet-side">
                      <div className="fl-meet-small">Participant A</div>
                      <div className="fl-meet-small">Participant B</div>
                    </div>
                  </div>
                </div>

                <div
                  className="fl-cap-layer"
                  style={{ clipPath: `inset(0 ${100 - captureSplit}% 0 0)` }}
                >
                  <div className="fl-meet-mock">
                    <div className="fl-meet-tile">Speaker camera</div>
                    <div className="fl-meet-side">
                      <div className="fl-meet-small">Participant A</div>
                      <div className="fl-meet-small">Participant B</div>
                    </div>
                  </div>
                  <div className="fl-floating-notch-sample">
                    “Welcome to Flow. Keep every line anchored right below your lens…”
                  </div>
                </div>

                <div className="fl-cap-divider" style={{ left: `${captureSplit}%` }}>
                  <span className="fl-cap-handle" aria-hidden="true">
                    ‹ ›
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={88}
                  value={captureSplit}
                  aria-label="Compare your screen and audience capture view"
                  className="fl-cap-range"
                  onChange={(e) => setCaptureSplit(Number(e.target.value))}
                />
              </div>
            </article>

            <article className="fl-bento-card fl-col-7" data-fl-reveal>
              <div>
                <h3 className="fl-bento-title">Alongside your meeting and recording apps</h3>
                <p className="fl-bento-copy">
                  Keep Flow docked above your call or recording canvas without obscuring shared slides.
                </p>
              </div>
              <div data-ui="bento-apps" data-fl-reveal>
                <div className="fl-mini-notch">
                  “Next, let’s walk through how our desktop workflow saves setup time…”
                </div>
                <div className="fl-dark-call-win">
                  <div className="fl-call-person">A</div>
                  <div className="fl-call-person">S</div>
                </div>
                <div className="fl-apps-row">
                  <span className="fl-app-tag">Zoom</span>
                  <span className="fl-app-tag">Google Meet</span>
                  <span className="fl-app-tag">Microsoft Teams</span>
                  <span className="fl-app-tag">OBS Studio</span>
                </div>
              </div>
            </article>

            <article className="fl-bento-card fl-col-5" data-fl-reveal>
              <div>
                <h3 className="fl-bento-title">Voice following, on your device</h3>
                <p className="fl-bento-copy">
                  Speech recognition runs locally on your computer with zero cloud audio and instant keyboard control.
                </p>
              </div>
              <div data-ui="bento-voice" data-fl-reveal>
                <div className="fl-voice-wave-box">
                  <div className="fl-bars" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="fl-voice-note">On-device speech matching</div>
                </div>
                <div className="fl-keys-mini">
                  <div className="fl-key-pill">
                    <span>Play / Pause</span>
                    <kbd>Space</kbd>
                  </div>
                  <div className="fl-key-pill">
                    <span>Speed</span>
                    <kbd>↑ ↓</kbd>
                  </div>
                  <div className="fl-key-pill">
                    <span>Exit notch</span>
                    <kbd>Esc</kbd>
                  </div>
                  <div className="fl-key-pill">
                    <span>Capture</span>
                    <kbd>Hidden</kbd>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Arched transition from white Bento into #eef3f9 Use Cases */}
      <svg
        className="fl-arch-divider"
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ backgroundColor: '#ffffff' }}
      >
        <path d="M0 84 Q720 0 1440 84 L1440 86 L0 86 Z" fill="#eef3f9" />
      </svg>

      {/* SECTION 4: USE CASES */}
      <section id="use-cases" className="fl-cases-section">
        <div className="fl-wrap">
          <div className="fl-section-center-head">
            <h2 className="fl-section-title" data-fl-reveal>
              Built for everyone on camera.
            </h2>
            <p className="fl-section-sub" data-fl-reveal>
              Whether you are recording a tutorial, presenting slides, or speaking in class, Flow keeps you focused on your audience.
            </p>
          </div>

          <div className="fl-cases-grid">
            {USE_CASES.map((item) => (
              <article key={item.title} className="fl-case-tile" data-fl-reveal>
                <h3 className="fl-case-title">{item.title}</h3>
                <p className="fl-case-copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Arched transition from #eef3f9 into white FAQ */}
      <svg
        className="fl-arch-divider"
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ backgroundColor: '#eef3f9' }}
      >
        <path d="M0 84 Q720 0 1440 84 L1440 86 L0 86 Z" fill="#ffffff" />
      </svg>

      {/* SECTION 5: FAQ */}
      <section id="faq" className="fl-faq-section">
        <div className="fl-wrap">
          <div className="fl-section-center-head">
            <h2 className="fl-section-title" data-fl-reveal>
              Questions and answers.
            </h2>
            <p className="fl-section-sub" data-fl-reveal>
              Everything you need to know about privacy, voice following, and Windows compatibility.
            </p>
          </div>

          <div className="fl-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="fl-faq-item" data-fl-reveal>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="fl-faq-q"
                  >
                    <span>{item.q}</span>
                    <span className="fl-faq-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="fl-faq-a">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-width Arched Transition into Unified Cobalt Footer */}
      <svg
        className="fl-arch-top"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ backgroundColor: '#ffffff' }}
      >
        <path d="M0 90 Q720 0 1440 90 L1440 92 L0 92 Z" fill="#0e52e0" />
      </svg>

      {/* SECTION 6: UNIFIED PROPORTIONAL FULL-WIDTH ARCHED FOOTER */}
      <footer id="download" className="fl-unified-footer">
        <div className="fl-footer-main">
          <div className="fl-footer-identity" data-fl-reveal>
            <h2 className="fl-footer-title">Ready for your next take.</h2>
            <p className="fl-footer-sub">
              Download Flow v1.0.0 for Windows 10 and 11. Free, lightweight, and completely local.
            </p>
          </div>

          <div className="fl-footer-brand-center" data-fl-reveal>
            <img
              src={flowLogoWhite}
              width={777}
              height={339}
              alt="Flow"
              className="fl-footer-full-logo"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="fl-footer-cta-row" data-fl-reveal>
            <a
              href={DIRECT_INSTALLER_URL}
              download="Flow.Setup.1.0.0.exe"
              onClick={(e) =>
                handleDownloadClick(
                  e,
                  DIRECT_INSTALLER_URL,
                  'Flow.Setup.1.0.0.exe',
                  'Flow Installer (.exe)'
                )
              }
              className="fl-btn fl-btn-white"
            >
              <WindowsIcon />
              Download for Windows
            </a>
            <a
              href={PORTABLE_EXE_URL}
              download="Flow.1.0.0.exe"
              onClick={(e) =>
                handleDownloadClick(
                  e,
                  PORTABLE_EXE_URL,
                  'Flow.1.0.0.exe',
                  'Portable Executable (.exe)'
                )
              }
              className="fl-btn fl-btn-glass"
            >
              Portable (.exe)
            </a>
          </div>
        </div>

        <div className="fl-footer-bar">
          <span>Flow — Desktop Teleprompter</span>
          <nav className="fl-footer-nav" aria-label="Footer navigation">
            <button type="button" onClick={onBackHome} className="fl-footer-link">
              Varp Labs
            </button>
            <a href="#demo" className="fl-footer-link">
              Live Notch
            </a>
            <a href="#how-it-works" className="fl-footer-link">
              How it works
            </a>
            <a href="#use-cases" className="fl-footer-link">
              Use cases
            </a>
            <a href="#faq" className="fl-footer-link">
              FAQ
            </a>
            <a
              href="https://github.com/ayazkhan-in/flow"
              target="_blank"
              rel="noopener noreferrer"
              className="fl-footer-link"
            >
              GitHub
            </a>
          </nav>
          <span className="fl-footer-right">Windows 10 &amp; 11 · MIT License</span>
        </div>
      </footer>

      {mobileDownloadPrompt && (
        <div
          className="fl-mobile-win-backdrop"
          role="presentation"
          onClick={() => setMobileDownloadPrompt(null)}
        >
          <div
            className="fl-mobile-win-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fl-win-prompt-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="fl-mobile-win-badge">
              <WindowsIcon />
              <span>Windows 10 &amp; 11 Desktop App</span>
            </div>
            <h2 id="fl-win-prompt-title" className="fl-mobile-win-title">
              Flow works on Windows PCs
            </h2>
            <p className="fl-mobile-win-copy">
              Open <strong>varplabs.com/flow</strong> on your Windows computer to install and run the teleprompter, or download the {mobileDownloadPrompt.label} file to your phone now.
            </p>
            <div className="fl-mobile-win-actions">
              <a
                href={mobileDownloadPrompt.url}
                download={mobileDownloadPrompt.filename}
                onClick={() => setMobileDownloadPrompt(null)}
                className="fl-btn fl-btn-blue"
              >
                <WindowsIcon />
                Download anyway
              </a>
              <button
                type="button"
                onClick={() => setMobileDownloadPrompt(null)}
                className="fl-btn fl-mobile-win-cancel"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
