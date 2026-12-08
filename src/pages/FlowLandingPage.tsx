import { useEffect, useMemo, useRef, useState } from 'react';
import flowLogoWhite from '../../assets/flow/flow-logo-white.png';
import flowAppLogo from '../../assets/flow/flow-app-logo.png';
import flowAbstractWhite from '../../assets/flow/flow-abstract-white.png';
import wallpaperLight from '../../assets/flow/wallpaper-light.jpg';
import wallpaperDark from '../../assets/flow/wallpaper-dark.jpg';
import './flow.css';

interface FlowLandingPageProps {
  onBackHome: () => void;
}

type DemoPresetId = 'demo' | 'creator' | 'student';
type PlaybackMode = 'voice' | 'manual';
type NotchTheme = 'dark' | 'light';

const DEMO_PRESETS: Record<DemoPresetId, { label: string; text: string }> = {
  demo: {
    label: 'Product Demo',
    text: 'Good afternoon, everyone. Flow keeps your script right below the webcam so every take stays natural, clear, and completely on pace.',
  },
  creator: {
    label: 'YouTube Intro',
    text: 'Hey creators, welcome back to the channel. Today I am filming directly into the lens with zero second-monitor glances and automatic voice pacing.',
  },
  student: {
    label: 'Class Pitch',
    text: 'Our capstone project measures urban heat islands using open satellite bands, giving neighborhood planners clear street-level maps before summer.',
  },
};

export default function FlowLandingPage({ onBackHome }: FlowLandingPageProps) {
  const [presetId, setPresetId] = useState<DemoPresetId>('demo');
  const [scriptText, setScriptText] = useState<string>(DEMO_PRESETS.demo.text);
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(4);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [mode, setMode] = useState<PlaybackMode>('voice');
  const [theme, setTheme] = useState<NotchTheme>('dark');
  const [wpm, setWpm] = useState<number>(165);
  const [transparency, setTransparency] = useState<number>(22);
  const [audienceView, setAudienceView] = useState<boolean>(false);
  const [scrollOffsetY, setScrollOffsetY] = useState<number>(0);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    root.classList.add('fl-anim');
    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-fl-reveal]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 55, 200)}ms`;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.add('is-in');
      } else {
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, []);

  const words = useMemo(
    () => scriptText.trim().split(/\s+/).filter(Boolean),
    [scriptText]
  );

  useEffect(() => {
    if (words.length === 0) {
      setCurrentWordIndex(0);
    } else if (currentWordIndex >= words.length) {
      setCurrentWordIndex(0);
    }
  }, [words.length, currentWordIndex]);

  // Continuous pacing when playing
  useEffect(() => {
    if (!isPlaying || words.length === 0) return;
    const intervalMs = Math.max(200, Math.round((60 / wpm) * 1000));
    const timer = window.setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, wpm, words.length]);

  useEffect(() => {
    const activeEl = wordRefs.current[currentWordIndex];
    if (!activeEl) {
      setScrollOffsetY(0);
      return;
    }
    setScrollOffsetY(Math.max(0, activeEl.offsetTop - 24));
  }, [currentWordIndex, scriptText]);

  const remainingWords = Math.max(0, words.length - currentWordIndex);
  const secondsLeft = Math.ceil((remainingWords / wpm) * 60);
  const formattedTimeLeft = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')} left`;

  const alpha = ((100 - transparency) / 100).toFixed(2);
  const notchBg =
    theme === 'dark'
      ? `rgba(10, 14, 26, ${alpha})`
      : `rgba(255, 255, 255, ${alpha})`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={pageRef} className="flow-page">
      {/* HERO SHELL */}
      <div className="fl-hero-shell">
        <img
          src={wallpaperDark}
          width={1280}
          height={800}
          alt=""
          aria-hidden="true"
          className="fl-ambient-photo"
          fetchPriority="high"
          decoding="async"
        />
        <div className="fl-ambient-scrim" aria-hidden="true" />

        <header className="fl-header">
          <div className="fl-wrap">
            <div className="fl-nav-bar">
              <a href="#hero" className="fl-brand-link" aria-label="Flow home">
                <img
                  src={flowLogoWhite}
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
                  Live Studio
                </a>
                <a href="#how-it-works" className="fl-nav-link">
                  How it works
                </a>
                <a href="#shortcuts" className="fl-nav-link">
                  Shortcuts
                </a>
              </nav>
              <a
                href="https://github.com/ayazkhan-in/flow/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="fl-btn fl-btn-white fl-nav-cta"
              >
                Download for Windows
              </a>
            </div>
          </div>
        </header>

        <main>
          <section id="hero" className="fl-wrap fl-hero-grid">
            <div>
              <h1 className="fl-hero-title">
                <span className="fl-line-mask">
                  <span className="fl-line-inner">Keep your eyes</span>
                </span>
                <span className="fl-line-mask">
                  <span className="fl-line-inner fl-line-inner-2">on the lens.</span>
                </span>
              </h1>
              <p className="fl-hero-lead">
                Flow anchors a frosted teleprompter right beneath your webcam—moving offline with your speech and hidden from every screen share.
              </p>
              <div className="fl-hero-actions">
                <a
                  href="https://github.com/ayazkhan-in/flow/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fl-btn fl-btn-white"
                >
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
              <p className="fl-hero-note">
                Windows 10 &amp; 11 · Offline voice following · Native capture exclusion
              </p>
            </div>

            {/* Hero Optical Bezel + Frosted Notch Fragment */}
            <div data-ui="hero-stage">
              <div className="fl-display-bezel">
                <div className="fl-bezel-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="fl-webcam-ring" title="Webcam lens">
                  <span className="fl-webcam-core" />
                </span>
                <span className="fl-bezel-badge">Capture Excluded</span>
              </div>

              <div className="fl-display-canvas">
                <img
                  src={wallpaperDark}
                  width={1280}
                  height={800}
                  alt="Desktop background behind the frosted Flow notch"
                  className="fl-display-wallpaper"
                  decoding="async"
                />

                <div className="fl-hero-notch">
                  <div className="fl-notch-script">
                    <span className="fl-w-past">Good afternoon, everyone.</span>{' '}
                    <span className="fl-w-now">I’m Ayaz,</span>{' '}
                    <span>and Flow keeps every talking point docked beside your camera.</span>
                  </div>
                  <div className="fl-notch-meta-row">
                    <span className="fl-live-dot-label">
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
                    <span>0:24 left</span>
                  </div>
                </div>

                <div className="fl-deck-window">
                  <div className="fl-deck-top">
                    <span>Presentation Window · Slide 4 of 9</span>
                    <span className="fl-deck-pill">Hidden in OBS &amp; Zoom</span>
                  </div>
                  <div className="fl-deck-body">GreenChain Q3 Infrastructure Overview</div>
                  <div className="fl-deck-sub">
                    Your audience sees your slides or webcam feed while your script hovers cleanly in glass above.
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* SECTION 2: STUDIO LIVE DEMO */}
      <section id="demo" className="fl-studio-section">
        <div className="fl-wrap">
          <div className="fl-studio-head" data-fl-reveal>
            <h2 className="fl-section-title">Test the glass notch live</h2>
            <p className="fl-section-lead">
              Click any word to jump, switch between voice-following and manual WPM scroll, or toggle Audience View to see Capture Exclusion in action.
            </p>
          </div>

          <div data-ui="studio-stage" data-fl-reveal>
            {/* Simulated Desktop Monitor */}
            <div className="fl-monitor-canvas">
              <img
                src={theme === 'dark' ? wallpaperDark : wallpaperLight}
                width={1280}
                height={800}
                alt="Desktop wallpaper behind the Flow camera notch"
                className="fl-monitor-bg"
                loading="lazy"
                decoding="async"
              />
              <div className="fl-monitor-bezel">
                <span className="fl-camera-dot" title="Webcam lens" />
              </div>

              <div
                className={`fl-live-notch ${theme === 'dark' ? 'is-dark' : 'is-light'} ${
                  audienceView ? 'is-hidden-audience' : ''
                }`}
                style={{ backgroundColor: notchBg }}
                aria-live="polite"
              >
                <div className="fl-notch-viewport">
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
                        className={`fl-notch-word ${
                          idx < currentWordIndex
                            ? 'is-passed'
                            : idx === currentWordIndex
                              ? 'is-current'
                              : ''
                        }`}
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="fl-notch-footer">
                  <div className="fl-notch-status">
                    <span className="fl-dot" />
                    <span>
                      {!isPlaying
                        ? 'Paused'
                        : mode === 'voice'
                          ? 'Voice Follow'
                          : `Manual · ${wpm} WPM`}
                    </span>
                  </div>
                  <div className={`fl-wave ${!isPlaying ? 'is-paused' : ''}`} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="fl-time-left">{formattedTimeLeft}</div>
                </div>
              </div>

              <div className="fl-monitor-scene">
                <div className="fl-scene-title">
                  {audienceView
                    ? 'Audience screen share: Teleprompter hidden'
                    : 'Your screen: Floating glass notch active'}
                </div>
                <div className="fl-scene-sub">
                  {audienceView
                    ? 'WDA_EXCLUDEFROMCAPTURE removes Flow from Zoom, Meet, Teams, and OBS captures.'
                    : 'Click any word inside the notch above, or switch to Audience View on the right.'}
                </div>
              </div>

              <div className="fl-view-dock" role="group" aria-label="Screen capture preview">
                <button
                  type="button"
                  onClick={() => setAudienceView(false)}
                  className={`fl-view-btn ${!audienceView ? 'is-active' : ''}`}
                >
                  Your Screen
                </button>
                <button
                  type="button"
                  onClick={() => setAudienceView(true)}
                  className={`fl-view-btn ${audienceView ? 'is-active' : ''}`}
                >
                  Audience View
                </button>
              </div>
            </div>

            {/* Right: Frosted Glass Inspector */}
            <aside className="fl-inspector">
              <div className="fl-insp-actions">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="fl-insp-primary"
                >
                  {isPlaying ? 'Pause Prompter' : 'Resume Prompter'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentWordIndex(0);
                    setIsPlaying(true);
                  }}
                  className="fl-insp-secondary"
                >
                  Reset
                </button>
              </div>

              <div className="fl-seg-track" role="group" aria-label="Playback mode">
                <button
                  type="button"
                  onClick={() => setMode('voice')}
                  className={`fl-seg-item ${mode === 'voice' ? 'is-active' : ''}`}
                >
                  Voice Follow
                </button>
                <button
                  type="button"
                  onClick={() => setMode('manual')}
                  className={`fl-seg-item ${mode === 'manual' ? 'is-active' : ''}`}
                >
                  Manual Scroll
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
                  className="fl-speak-btn"
                >
                  Tap as you speak (+3 words)
                </button>
              ) : (
                <label className="fl-slider-group">
                  <span className="fl-slider-label">
                    <span>Scroll Speed</span>
                    <span>{wpm} WPM</span>
                  </span>
                  <input
                    type="range"
                    min={90}
                    max={240}
                    value={wpm}
                    onChange={(e) => setWpm(Number(e.target.value))}
                  />
                </label>
              )}

              <div className="fl-seg-track" role="group" aria-label="Notch theme">
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`fl-seg-item ${theme === 'dark' ? 'is-active' : ''}`}
                >
                  Dark Glass
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`fl-seg-item ${theme === 'light' ? 'is-active' : ''}`}
                >
                  Light Glass
                </button>
              </div>

              <label className="fl-slider-group">
                <span className="fl-slider-label">
                  <span>Glass Transparency</span>
                  <span>{transparency}%</span>
                </span>
                <input
                  type="range"
                  min={4}
                  max={55}
                  value={transparency}
                  onChange={(e) => setTransparency(Number(e.target.value))}
                />
              </label>

              <div className="fl-preset-row" role="group" aria-label="Sample scripts">
                {(Object.keys(DEMO_PRESETS) as DemoPresetId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setPresetId(id);
                      setScriptText(DEMO_PRESETS[id].text);
                      setCurrentWordIndex(0);
                    }}
                    className={`fl-preset-chip ${presetId === id ? 'is-active' : ''}`}
                  >
                    {DEMO_PRESETS[id].label}
                  </button>
                ))}
              </div>

              <textarea
                aria-label="Edit script text"
                className="fl-script-textarea"
                value={scriptText}
                onChange={(e) => {
                  setScriptText(e.target.value);
                  setCurrentWordIndex(0);
                }}
              />
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 3: CAPABILITIES BENTO */}
      <section id="how-it-works" className="fl-cap-section">
        <div className="fl-wrap">
          <div className="fl-cap-section-head" data-fl-reveal>
            <h2 className="fl-section-title">Designed for the camera</h2>
          </div>

          <div className="fl-bento-grid">
            <article className="fl-glass-panel fl-panel-7" data-fl-reveal>
              <div>
                <h3 className="fl-panel-title">Moves with your voice</h3>
                <p className="fl-panel-text">
                  On-device speech matching tracks your spoken words locally with zero cloud audio, pausing automatically when you ad-lib or take a breath.
                </p>
              </div>
              <div data-ui="voice-bento">
                <div className="fl-vb-row">
                  <span>Voice Follow · On-device</span>
                  <span>Pause on silence</span>
                </div>
                <div className="fl-vb-quote">
                  “…connects regenerative{' '}
                  <span className="fl-vb-hl">agriculture with global</span> corporate liquidity.”
                </div>
              </div>
            </article>

            <article className="fl-glass-panel fl-panel-5" data-fl-reveal>
              <img
                src={flowAbstractWhite}
                width={354}
                height={430}
                alt=""
                aria-hidden="true"
                className="fl-panel-bg-mark"
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3 className="fl-panel-title">Fits any webcam bezel</h3>
                <p className="fl-panel-text">
                  Resize width, height, font scale, and transparency so the notch blends naturally beneath your laptop or monitor camera.
                </p>
              </div>
              <div data-ui="tuning-bento">
                <div className="fl-tb-row">
                  <span>Width</span>
                  <span>560 px</span>
                </div>
                <div className="fl-tb-track">
                  <span className="fl-tb-fill" style={{ width: '64%' }} />
                </div>
                <div className="fl-tb-row">
                  <span>Height</span>
                  <span>152 px</span>
                </div>
                <div className="fl-tb-track">
                  <span className="fl-tb-fill" style={{ width: '42%' }} />
                </div>
              </div>
            </article>

            <article className="fl-glass-panel fl-panel-12" id="shortcuts" data-fl-reveal>
              <div>
                <h3 className="fl-panel-title">Invisible on calls, fast on keys</h3>
                <p className="fl-panel-text">
                  Native Windows capture exclusion hides Flow from Zoom, Microsoft Teams, Google Meet, and OBS while four global shortcuts control playback mid-take.
                </p>
              </div>
              <div data-ui="shortcuts-bento">
                <div className="fl-key-card">
                  <kbd>Space</kbd>
                  <span>Play / Pause</span>
                </div>
                <div className="fl-key-card">
                  <kbd>↑</kbd>
                  <span>Faster pace</span>
                </div>
                <div className="fl-key-card">
                  <kbd>↓</kbd>
                  <span>Slower pace</span>
                </div>
                <div className="fl-key-card">
                  <kbd>Esc</kbd>
                  <span>Close notch</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4: CLOSE + FOOTER */}
      <section id="download" className="fl-close-section">
        <div className="fl-wrap">
          <div className="fl-close-card" data-fl-reveal>
            <div className="fl-close-brand">
              <img
                src={flowAppLogo}
                width={714}
                height={714}
                alt="Flow application icon"
                className="fl-close-icon"
                loading="lazy"
                decoding="async"
              />
              <div>
                <h2 className="fl-close-title">Speak naturally. Stay on script.</h2>
                <p className="fl-close-lead">
                  Lightweight Windows desktop teleprompter with offline voice following and native capture exclusion included.
                </p>
              </div>
            </div>

            <div className="fl-close-actions">
              <a
                href="https://github.com/ayazkhan-in/flow/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="fl-btn fl-btn-white"
              >
                Download for Windows
              </a>
              <a
                href="https://github.com/ayazkhan-in/flow"
                target="_blank"
                rel="noopener noreferrer"
                className="fl-btn fl-btn-glass"
              >
                View on GitHub
              </a>
            </div>
          </div>

          <footer className="fl-footer">
            <span>Flow — Desktop Teleprompter</span>
            <div className="fl-footer-links">
              <button type="button" onClick={onBackHome} className="fl-footer-link">
                Varp Labs
              </button>
              <a href="#demo" className="fl-footer-link">
                Live Studio
              </a>
              <a href="#how-it-works" className="fl-footer-link">
                How it works
              </a>
              <a
                href="https://github.com/ayazkhan-in/flow"
                target="_blank"
                rel="noopener noreferrer"
                className="fl-footer-link"
              >
                GitHub
              </a>
            </div>
            <span className="fl-footer-right">Windows 10 &amp; 11 · MIT License</span>
          </footer>
        </div>
      </section>
    </div>
  );
}
