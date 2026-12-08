import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Check,
  Droplets,
  FlaskConical,
  Menu,
  ShieldAlert,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import wellumeLogo from '../../assets/wellume-logo.png';
import {
  StoreComingSoonRow,
  WellumeFooter,
} from '../components/wellume/WellumeShared';
import heroDewImg from '../../assets/wellume/wellume-air-dew.jpg';
import pillDewImg from '../../assets/wellume/pill-dew.jpg';
import pillSunImg from '../../assets/wellume/pill-sun.jpg';
import pillRainImg from '../../assets/wellume/pill-rain.jpg';
import pillMistImg from '../../assets/wellume/pill-mist.jpg';
import climateSkyImg from '../../assets/wellume/wellume-climate-sky.jpg';
import skinDaylightImg from '../../assets/wellume/wellume-skin-daylight.jpg';
import shelfEditImg from '../../assets/wellume/wellume-shelf-edit.jpg';
import './wellume.css';

type ClimateId = 'dry-uv' | 'humid-aqi' | 'cold-wind';
type TimeSlot = 'Morning' | 'Evening' | 'Night';
type SkinFeel = 'Tight' | 'Balanced' | 'Oily';

interface RoutineStep {
  id: string;
  product: string;
  role: string;
  why: string;
  whyTone: 'cool' | 'rose' | 'shelf';
  source: 'On your shelf' | 'Gap-fill match';
  icon: 'droplets' | 'flask' | 'sun' | 'shield';
}

interface ClimateScenario {
  id: ClimateId;
  label: string;
  summary: string;
  aqi: number;
  uv: number;
  humidity: number;
  temp: string;
  reasonLine: string;
  routines: Record<TimeSlot, RoutineStep[]>;
}

const HERO_WEATHER_FRAMES = [
  { id: 'dew', src: pillDewImg, label: 'Morning dew · 54% humidity' },
  { id: 'sun', src: pillSunImg, label: 'High UV 7 · clear daylight' },
  { id: 'rain', src: pillRainImg, label: 'Rain · 84% humidity' },
  { id: 'mist', src: pillMistImg, label: 'Coastal mist · cool air' },
];

const CLIMATE_SCENARIOS: ClimateScenario[] = [
  {
    id: 'dry-uv',
    label: 'Dry air & UV 7',
    summary: 'AQI 24 · UV 7 · 34% Hum · 68°F',
    aqi: 24,
    uv: 7,
    humidity: 34,
    temp: '68°F',
    reasonLine:
      'Low humidity pulls water from the surface; wellume keeps your oat cleanser gentle and pairs niacinamide with high-UV SPF 50.',
    routines: {
      Morning: [
        {
          id: 'du-m-1',
          product: 'Oat Milk Cleanser',
          role: 'Cleanse',
          why: 'Why: Low AQI 24',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'droplets',
        },
        {
          id: 'du-m-2',
          product: 'Niacinamide + Zinc',
          role: 'Hydrate',
          why: 'Why: 34% dry air',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'flask',
        },
        {
          id: 'du-m-3',
          product: 'Invisible Fluid SPF 50',
          role: 'Protect',
          why: 'Why: UV 7 High',
          whyTone: 'rose',
          source: 'On your shelf',
          icon: 'sun',
        },
      ],
      Evening: [
        {
          id: 'du-e-1',
          product: 'Micellar Balm Wash',
          role: 'Remove SPF',
          why: 'Why: UV film lift',
          whyTone: 'shelf',
          source: 'On your shelf',
          icon: 'droplets',
        },
        {
          id: 'du-e-2',
          product: 'Ceramide Barrier Cream',
          role: 'Seal',
          why: 'Why: 34% overnight loss',
          whyTone: 'cool',
          source: 'Gap-fill match',
          icon: 'shield',
        },
      ],
      Night: [
        {
          id: 'du-n-1',
          product: 'Squalane Recovery Drops',
          role: 'Buffer',
          why: 'Why: Dry air pacing',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'flask',
        },
        {
          id: 'du-n-2',
          product: 'Retinal 0.05% Serum',
          role: 'Renew · Tue/Fri',
          why: 'Why: Slow rollout wk 2',
          whyTone: 'rose',
          source: 'On your shelf',
          icon: 'shield',
        },
      ],
    },
  },
  {
    id: 'humid-aqi',
    label: 'Humid & PM2.5 138',
    summary: 'AQI 138 · UV 4 · 78% Hum · 81°F',
    aqi: 138,
    uv: 4,
    humidity: 78,
    temp: '81°F',
    reasonLine:
      'Elevated particulate matter increases oxidative stress while 78% humidity makes heavy occlusives feel congested.',
    routines: {
      Morning: [
        {
          id: 'ha-m-1',
          product: 'Amino Gel Cleanser',
          role: 'De-congest',
          why: 'Why: 78% high hum',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'droplets',
        },
        {
          id: 'ha-m-2',
          product: 'Vitamin C + Ferulic',
          role: 'Shield',
          why: 'Why: AQI 138 smog',
          whyTone: 'rose',
          source: 'Gap-fill match',
          icon: 'flask',
        },
        {
          id: 'ha-m-3',
          product: 'Matte Water Gel SPF 50',
          role: 'Protect',
          why: 'Why: Weightless UV 4',
          whyTone: 'shelf',
          source: 'On your shelf',
          icon: 'sun',
        },
      ],
      Evening: [
        {
          id: 'ha-e-1',
          product: 'Oat Milk Cleanser',
          role: 'Double cleanse',
          why: 'Why: PM2.5 clear',
          whyTone: 'rose',
          source: 'On your shelf',
          icon: 'droplets',
        },
        {
          id: 'ha-e-2',
          product: 'Azelaic Acid 10%',
          role: 'Calm pores',
          why: 'Why: Humid congestion',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'flask',
        },
      ],
      Night: [
        {
          id: 'ha-n-1',
          product: 'Panthenol B5 Mist',
          role: 'Light hydrate',
          why: 'Why: Skip heavy balm',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'droplets',
        },
      ],
    },
  },
  {
    id: 'cold-wind',
    label: 'Cold wind & 22% Hum',
    summary: 'AQI 19 · UV 2 · 22% Hum · 38°F',
    aqi: 19,
    uv: 2,
    humidity: 22,
    temp: '38°F',
    reasonLine:
      'Sub-25% humidity and cold wind strip surface lipids; exfoliating acids pause automatically to protect your barrier.',
    routines: {
      Morning: [
        {
          id: 'cw-m-1',
          product: 'Lukewarm Water Rinse',
          role: 'Preserve oils',
          why: 'Why: 38°F cold wind',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'droplets',
        },
        {
          id: 'cw-m-2',
          product: 'Hyaluronic + Ectoin',
          role: 'Bind water',
          why: 'Why: 22% dry air',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'flask',
        },
        {
          id: 'cw-m-3',
          product: 'Rich Mineral SPF 30',
          role: 'Wind shield',
          why: 'Why: UV 2 + barrier',
          whyTone: 'shelf',
          source: 'On your shelf',
          icon: 'sun',
        },
      ],
      Evening: [
        {
          id: 'cw-e-1',
          product: 'Oat Milk Cleanser',
          role: 'Gentle wash',
          why: 'Why: Low AQI 19',
          whyTone: 'cool',
          source: 'On your shelf',
          icon: 'droplets',
        },
        {
          id: 'cw-e-2',
          product: 'Ceramide Lipid Cream',
          role: 'Rebuild',
          why: 'Why: Acids paused',
          whyTone: 'rose',
          source: 'On your shelf',
          icon: 'shield',
        },
      ],
      Night: [
        {
          id: 'cw-n-1',
          product: 'Petrolatum Balm Seal',
          role: 'Lock moisture',
          why: 'Why: 22% overnight',
          whyTone: 'cool',
          source: 'Gap-fill match',
          icon: 'shield',
        },
      ],
    },
  },
];

const WEEK_DAYS = [
  { day: 'T', date: 2, done: true },
  { day: 'W', date: 3, done: true },
  { day: 'T', date: 4, done: true },
  { day: 'F', date: 5, active: true },
  { day: 'S', date: 6, done: false },
  { day: 'S', date: 7, done: false },
  { day: 'M', date: 8, done: false },
];

const CHECKIN_RESPONSES: Record<SkinFeel, string> = {
  Tight: 'Logged Tight. Tonight pauses exfoliants and bumps ceramide lipid layering.',
  Balanced: 'Logged Balanced. Your current active cadence stays on track for day 14.',
  Oily: 'Logged Oily. Tomorrow morning trims emollient weight and keeps niacinamide.',
};

const LOOP_CADENCE = [
  {
    moment: 'Lighting & framing check',
    detail:
      'Before capture, wellume verifies even window daylight and head position so scores reflect real skin rather than shadows.',
  },
  {
    moment: 'Confirm & Correct',
    detail:
      'Review allergies, sensitivities, pregnancy or nursing status, and product budget before any ingredient ever enters your plan.',
  },
  {
    moment: 'Current shelf priority',
    detail:
      'Scan barcodes or search bottles you already own. Missing functional steps only trigger budget-matched gap-fill options.',
  },
  {
    moment: '5-second check-in & 14-day re-scan',
    detail:
      'Tap Tight, Balanced, or Oily in five seconds daily, then compare bi-weekly scans against local weather and product logs.',
  },
];

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MaskedHeadingProps {
  children: React.ReactNode;
  className: string;
  reducedMotion: boolean | null;
}

function MaskedHeading({ children, className, reducedMotion }: MaskedHeadingProps) {
  return (
    <motion.div
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      <div className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
        <motion.h2
          variants={{
            hidden: { y: '100%' },
            visible: { y: '0%' },
          }}
          transition={{ duration: 0.85, ease: EASE_EXPO }}
          className={className}
        >
          {children}
        </motion.h2>
      </div>
    </motion.div>
  );
}

interface WellumeLandingPageProps {
  onNavigate?: (path: string) => void;
}

export default function WellumeLandingPage({ onNavigate }: WellumeLandingPageProps) {
  const [selectedClimate, setSelectedClimate] = useState<ClimateId>('dry-uv');
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('Morning');
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({
    'du-m-2': true,
    'ha-m-1': true,
    'cw-m-2': true,
  });
  const [skinFeel, setSkinFeel] = useState<SkinFeel>('Balanced');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [weatherIndex, setWeatherIndex] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  );

  const shouldReduceMotion = useReducedMotion();
  const disableParallax = Boolean(shouldReduceMotion || isMobileViewport);

  const [splashPhase, setSplashPhase] = useState<'intro' | 'pill' | 'morphing' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    if (window.scrollY > 40) return 'done';
    return 'intro';
  });
  const [morphTargetRect, setMorphTargetRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    borderRadius: number;
  } | null>(null);
  const pillTargetRef = useRef<HTMLSpanElement | null>(null);
  const pillDocked = splashPhase === 'done';
  const heroRevealed = splashPhase === 'morphing' || splashPhase === 'done';

  const heroRef = useRef<HTMLElement | null>(null);
  const graphRef = useRef<HTMLDivElement | null>(null);
  const routineRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const loopRef = useRef<HTMLElement | null>(null);

  const isGraphInView = useInView(graphRef, { once: true, amount: 0.25 });
  const [hasScrolledForGraph, setHasScrolledForGraph] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY >= 32 : false,
  );
  const graphActive = Boolean(
    shouldReduceMotion || (heroRevealed && isGraphInView && hasScrolledForGraph),
  );

  const smoothConfig = { stiffness: 110, damping: 24, mass: 0.35 };

  const { scrollYProgress: heroRaw } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroProgress = useSpring(heroRaw, smoothConfig);
  const heroCopyY = useTransform(heroProgress, [0, 1], [0, -48]);
  const heroCopyOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.2]);
  const heroImageY = useTransform(heroProgress, [0, 1], [0, 88]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.13]);

  const { scrollYProgress: routineRaw } = useScroll({
    target: routineRef,
    offset: ['start end', 'end start'],
  });
  const routineProgress = useSpring(routineRaw, smoothConfig);
  const routineCardY = useTransform(routineProgress, [0, 1], [48, -28]);

  const { scrollYProgress: portraitRaw } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });
  const portraitProgress = useSpring(portraitRaw, smoothConfig);
  const portraitY = useTransform(portraitProgress, [0, 1], [-50, 50]);
  const portraitScale = useTransform(portraitProgress, [0, 1], [1.14, 1.02]);

  const { scrollYProgress: shelfRaw } = useScroll({
    target: shelfRef,
    offset: ['start end', 'end start'],
  });
  const shelfProgress = useSpring(shelfRaw, smoothConfig);
  const shelfY = useTransform(shelfProgress, [0, 1], [-44, 44]);
  const shelfScale = useTransform(shelfProgress, [0, 1], [1.12, 1.0]);

  const { scrollYProgress: loopRaw } = useScroll({
    target: loopRef,
    offset: ['start end', 'end start'],
  });
  const loopProgress = useSpring(loopRaw, smoothConfig);
  const loopImageScale = useTransform(loopProgress, [0, 1], [1.18, 1.0]);
  const loopImageY = useTransform(loopProgress, [0, 1], [-28, 28]);

  const activeScenario =
    CLIMATE_SCENARIOS.find((s) => s.id === selectedClimate) || CLIMATE_SCENARIOS[0];
  const currentSteps = activeScenario.routines[timeSlot];
  const currentWeatherFrame = HERO_WEATHER_FRAMES[weatherIndex];

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevColor = document.body.style.color;
    document.body.style.backgroundColor = '#F7F7F6';
    document.body.style.color = '#151414';
    document.documentElement.classList.add('wl-js');

    // Preload hero imagery and lightweight pill thumbnails so transitions never stutter
    [heroDewImg, climateSkyImg, ...HERO_WEATHER_FRAMES.map((frame) => frame.src)].forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });

    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);

    return () => {
      mq.removeEventListener('change', syncViewport);
      document.body.style.backgroundColor = prevBg;
      document.body.style.color = prevColor;
      document.documentElement.classList.remove('wl-js', 'wl-hero-ready');
    };
  }, []);

  useEffect(() => {
    if (heroRevealed || shouldReduceMotion) {
      document.documentElement.classList.add('wl-hero-ready');
    } else {
      document.documentElement.classList.remove('wl-hero-ready');
    }
  }, [heroRevealed, shouldReduceMotion]);

  useEffect(() => {
    if (splashPhase === 'intro') {
      // Phase 1 (~0.8s): full-bleed image + centered "wellume" text, then curve corners into a pill
      const timer = window.setTimeout(() => {
        setSplashPhase('pill');
      }, 800);
      return () => window.clearTimeout(timer);
    }

    if (splashPhase === 'pill') {
      // Phase 2 (~1.2s more, ~2.0s total): round into full stadium pill, then shrink into hero pill
      const timer = window.setTimeout(() => {
        const rect = pillTargetRef.current?.getBoundingClientRect();
        if (rect && rect.width > 10 && rect.height > 10) {
          setMorphTargetRect({
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            borderRadius: Math.round(rect.height / 2),
          });
          setSplashPhase('morphing');
        } else {
          setSplashPhase('done');
        }
      }, 1200);
      return () => window.clearTimeout(timer);
    }
  }, [splashPhase]);

  useEffect(() => {
    if (shouldReduceMotion || hasScrolledForGraph) return;
    const onScroll = () => {
      if (window.scrollY >= 32) {
        setHasScrolledForGraph(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [shouldReduceMotion, hasScrolledForGraph]);

  useEffect(() => {
    if (shouldReduceMotion || !pillDocked) return;
    const timer = window.setInterval(() => {
      setWeatherIndex((prev) => (prev + 1) % HERO_WEATHER_FRAMES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, pillDocked]);

  const toggleStep = (id: string) => {
    setCompletedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const renderStepIcon = (icon: RoutineStep['icon']) => {
    switch (icon) {
      case 'droplets':
        return <Droplets size={18} strokeWidth={1.75} />;
      case 'flask':
        return <FlaskConical size={18} strokeWidth={1.75} />;
      case 'sun':
        return <Sun size={18} strokeWidth={1.75} />;
      case 'shield':
        return <ShieldAlert size={18} strokeWidth={1.75} />;
    }
  };

  const splashVw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const splashVh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const splashPadX =
    splashVw < 640 ? 16 : Math.min(48, Math.round(splashVw * 0.035));
  const splashPadY =
    splashVh < 680 ? 16 : Math.min(44, Math.round(splashVh * 0.045));

  const splashFullBox = {
    left: 0,
    top: 0,
    width: splashVw,
    height: splashVh,
    borderRadius: 0,
  };
  const splashPillWidth = Math.max(240, splashVw - splashPadX * 2);
  const splashPillHeight = Math.max(240, splashVh - splashPadY * 2);
  const splashPillBox = {
    left: splashPadX,
    top: splashPadY,
    width: splashPillWidth,
    height: splashPillHeight,
    borderRadius: Math.round(Math.min(splashPillWidth, splashPillHeight) / 2),
  };

  const splashTargetBox =
    splashPhase === 'intro'
      ? splashFullBox
      : splashPhase === 'pill'
        ? splashPillBox
        : morphTargetRect ?? splashPillBox;

  return (
    <div className="wellume-page" id="top">
      {/* Splash Intro: full-bleed photo + navbar-font "wellume" -> rounds into pill -> hero reveals as pill shrinks into place */}
      {splashPhase !== 'done' && !shouldReduceMotion && (
        <>
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: splashPhase === 'morphing' ? 0 : 1 }}
            transition={{ duration: 0.44, ease: EASE_OUT }}
            className={`fixed inset-0 z-50 bg-[#F7F7F6] ${
              splashPhase !== 'morphing' ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{ touchAction: 'none' }}
            onWheel={(e) => e.preventDefault()}
            aria-hidden="true"
          />

          <motion.div
            initial={splashFullBox}
            animate={splashTargetBox}
            transition={{
              duration: splashPhase === 'morphing' ? 0.85 : 0.92,
              ease: splashPhase === 'morphing' ? EASE_EXPO : EASE_OUT,
            }}
            onAnimationComplete={() => {
              if (splashPhase === 'morphing') {
                setSplashPhase('done');
              }
            }}
            style={{ position: 'fixed' }}
            className="z-[51] overflow-hidden bg-[#ECECE9] pointer-events-none"
            aria-hidden="true"
          >
            <motion.img
              src={heroDewImg}
              alt=""
              fetchPriority="high"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.2, ease: EASE_OUT }}
              className="w-full h-full object-cover"
            />
            <motion.div
              animate={{ opacity: splashPhase === 'morphing' ? 0 : 1 }}
              transition={{ duration: 0.36, ease: EASE_OUT }}
              className="absolute inset-0 bg-[#151414]/25 flex items-center justify-center px-6"
            >
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={
                  splashPhase === 'morphing'
                    ? { opacity: 0, scale: 0.72 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                transition={{
                  duration: splashPhase === 'morphing' ? 0.32 : 0.55,
                  ease: EASE_OUT,
                }}
                style={{ fontFamily: 'var(--wl-font-text)' }}
                className="text-white text-[clamp(2.75rem,7vw,5.25rem)] leading-none tracking-tight font-semibold select-none"
              >
                wellume
              </motion.span>
            </motion.div>
          </motion.div>
        </>
      )}

      {/* Standalone Navigation — no back button to varplabs */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
        animate={heroRevealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.48, ease: EASE_OUT }}
        className="w-full py-4 sm:py-5"
      >
        <div className="wl-wrap flex items-center justify-between gap-4 sm:gap-6">
          <a href="#top" className="flex items-center gap-2.5 no-underline text-[#151414]">
            <img
              src={wellumeLogo}
              alt="wellume icon"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg block"
            />
            <span className="wl-body font-semibold tracking-tight">wellume</span>
          </a>

          <div className="flex items-center gap-4 sm:gap-7">
            <nav
              aria-label="wellume sections"
              className="hidden md:flex items-center gap-7 wl-small font-medium"
            >
              <a href="#routine-engine" className="wl-link">
                Routine
              </a>
              <a href="#analysis" className="wl-link">
                Analysis
              </a>
              <a
                href="/wellume/privacy"
                onClick={(e) => handleRouteClick(e, '/wellume/privacy')}
                className="wl-link"
              >
                Privacy
              </a>
              <a
                href="/wellume/terms"
                onClick={(e) => handleRouteClick(e, '/wellume/terms')}
                className="wl-link"
              >
                Terms
              </a>
            </nav>

            <a href="#routine-engine" className="wl-btn-primary">
              Try live routine
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#ECECE9] text-[#151414] cursor-pointer border-0"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile sections"
            className="md:hidden wl-wrap pt-3 pb-1 flex flex-wrap gap-x-5 gap-y-1 wl-body font-medium"
          >
            <a
              href="#routine-engine"
              onClick={() => setMobileMenuOpen(false)}
              className="wl-link inline-flex items-center min-h-[44px]"
            >
              Routine
            </a>
            <a
              href="#analysis"
              onClick={() => setMobileMenuOpen(false)}
              className="wl-link inline-flex items-center min-h-[44px]"
            >
              Analysis
            </a>
            <a
              href="/wellume/privacy"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleRouteClick(e, '/wellume/privacy');
              }}
              className="wl-link inline-flex items-center min-h-[44px]"
            >
              Privacy Policy
            </a>
            <a
              href="/wellume/terms"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleRouteClick(e, '/wellume/terms');
              }}
              className="wl-link inline-flex items-center min-h-[44px]"
            >
              Terms &amp; Conditions
            </a>
          </nav>
        )}
      </motion.header>

      <main>
        {/* Hero — sentence-as-layout with weather-morphing inline pill & scroll-receding coastal vista */}
        <section ref={heroRef} className="wl-wrap pt-5 sm:pt-8 md:pt-14 pb-12 md:pb-24">
          <div className="space-y-6 md:space-y-10">
            <motion.div
              style={disableParallax ? undefined : { y: heroCopyY, opacity: heroCopyOpacity }}
              className="space-y-6 md:space-y-10"
            >
              <h1 className="wl-display wl-lines max-w-[16ch]">
                <span className="wl-line">
                  <span className="wl-line-inner" style={{ '--i': 0 } as React.CSSProperties}>
                    Skincare for
                  </span>
                </span>
                <span className="block">
                  <span
                    ref={pillTargetRef}
                    className={`wl-inline-frame ${pillDocked ? 'opacity-100' : 'opacity-0'}`}
                    title={currentWeatherFrame.label}
                    onClick={() =>
                      setWeatherIndex((prev) => (prev + 1) % HERO_WEATHER_FRAMES.length)
                    }
                    aria-hidden="true"
                  >
                    <AnimatePresence initial={false} mode="sync">
                      <motion.img
                        key={currentWeatherFrame.id}
                        src={currentWeatherFrame.src}
                        alt=""
                        width={280}
                        height={158}
                        fetchPriority="high"
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: '100%' }
                        }
                        animate={{ opacity: 1, y: '0%' }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: '-100%' }
                        }
                        transition={{ duration: 0.55, ease: EASE_OUT }}
                      />
                    </AnimatePresence>
                  </span>
                  <span className="inline-block overflow-hidden align-baseline pb-[0.1em] -mb-[0.1em]">
                    <span className="wl-line-inner" style={{ '--i': 1 } as React.CSSProperties}>
                      today’s air.
                    </span>
                  </span>
                </span>
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pt-1 sm:pt-2">
                <div
                  className="lg:col-span-6 wl-hero-load"
                  style={{ '--d': '140ms' } as React.CSSProperties}
                >
                  <p className="wl-lead text-[#151414]">
                    wellume pairs guided selfie analysis with live humidity, AQI, UV index, and
                    temperature to build daily routines around the bottles already on your shelf.
                  </p>
                </div>

                <div
                  className="lg:col-span-6 flex items-start lg:justify-end wl-hero-load"
                  style={{ '--d': '220ms' } as React.CSSProperties}
                >
                  <StoreComingSoonRow badgeVariant="muted" align="end" />
                </div>
              </div>
            </motion.div>

            <figure className="relative wl-shutter w-full aspect-[16/10] sm:aspect-[16/8] md:aspect-[16/7] rounded-2xl md:rounded-3xl mt-2 sm:mt-4">
              <motion.div
                style={disableParallax ? undefined : { y: heroImageY, scale: heroImageScale }}
                className="w-full h-full"
              >
                <img
                  src={climateSkyImg}
                  alt="Warm morning sunlight catching a turquoise coastal wave and wet sand horizon"
                  width={2400}
                  height={1595}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>

              <div
                className="pointer-events-none absolute inset-0 bg-[#151414]/30"
                aria-hidden="true"
              />

              <motion.div
                ref={graphRef}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={
                  heroRevealed || shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 16 }
                }
                transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 sm:px-10"
              >
                <div className="w-full max-w-[540px] space-y-3">
                  <svg
                    viewBox="0 0 420 132"
                    className="w-full h-auto overflow-visible block"
                    role="img"
                    aria-label="Skin barrier and clarity trend rising from Day 1 through Day 14 to Day 28"
                  >
                    <defs>
                      <linearGradient id="wellumeCurveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#EC1D73" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#EC1D73" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <motion.path
                      d="M 22 108 C 96 98, 152 78, 210 60 C 272 42, 336 28, 398 20 L 398 124 L 22 124 Z"
                      fill="url(#wellumeCurveFill)"
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={graphActive ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }}
                    />

                    <motion.path
                      d="M 22 108 C 96 98, 152 78, 210 60 C 272 42, 336 28, 398 20"
                      fill="none"
                      stroke="#FF2B83"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={
                        graphActive
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        pathLength: { duration: 1.05, ease: EASE_EXPO },
                        opacity: { duration: 0.12, ease: 'linear' },
                      }}
                    />

                    {/* Baseline Day 1 solid ink dot */}
                    <motion.circle
                      cx={22}
                      cy={108}
                      r={7.5}
                      fill="#151414"
                      stroke="#FFFFFF"
                      strokeWidth={2}
                      initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
                      animate={
                        heroRevealed || shouldReduceMotion
                          ? { scale: 1, opacity: 1 }
                          : { scale: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.35, delay: 0.24, ease: EASE_OUT }}
                    />

                    {/* Midpoint checkpoint hollow pink ring */}
                    <motion.circle
                      cx={210}
                      cy={60}
                      r={7.5}
                      fill="#FFFFFF"
                      stroke="#FF2B83"
                      strokeWidth={4.5}
                      initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
                      animate={graphActive ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      transition={{ duration: 0.38, delay: 0.42, ease: EASE_OUT }}
                    />

                    {/* Improved peak hollow pink ring */}
                    <motion.circle
                      cx={398}
                      cy={20}
                      r={8.5}
                      fill="#FFFFFF"
                      stroke="#FF2B83"
                      strokeWidth={5}
                      initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
                      animate={graphActive ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      transition={{ duration: 0.42, delay: 0.84, ease: EASE_EXPO }}
                    />
                  </svg>

                  <p className="text-[15px] sm:text-[18px] font-semibold text-white leading-snug text-center m-0">
                    Calmer, clearer skin as routines adapt daily
                  </p>
                </div>
              </motion.div>
            </figure>
          </div>
        </section>

        {/* Section 1: Interactive Dynamic Environmental Routine Engine */}
        <section ref={routineRef} id="routine-engine" className="wl-wrap py-12 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-10 space-y-6 sm:space-y-8">
              <div className="space-y-4">
                <MaskedHeading className="wl-head" reducedMotion={shouldReduceMotion}>
                  Built for today’s air
                </MaskedHeading>
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT }}
                  className="wl-body text-[#151414]"
                >
                  Instead of locking your skin into a static checklist, wellume syncs local
                  humidity, AQI/PM2.5, UV index, and temperature—then attaches a short “Why” note
                  to every morning, evening, and night step.
                </motion.p>
              </div>

              <div className="space-y-3" role="group" aria-label="Simulate local weather">
                {CLIMATE_SCENARIOS.map((scenario, idx) => (
                  <motion.button
                    key={scenario.id}
                    type="button"
                    aria-pressed={selectedClimate === scenario.id}
                    onClick={() => setSelectedClimate(scenario.id)}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: EASE_OUT,
                    }}
                    className="wl-climate-btn"
                  >
                    <span className="wl-body font-semibold">{scenario.label}</span>
                    <span className="wl-small wl-tabular opacity-80">{scenario.summary}</span>
                  </motion.button>
                ))}
              </div>

              <motion.p
                key={activeScenario.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="wl-body text-[#151414] bg-[#ECECE9] rounded-2xl p-5"
              >
                {activeScenario.reasonLine}
              </motion.p>
            </div>

            {/* Live [data-ui] Mobile Interface Fragment */}
            <motion.div
              style={disableParallax ? undefined : { y: routineCardY }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 48, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.85, ease: EASE_EXPO }}
              className="lg:col-span-7"
            >
              <div data-ui="wellume-today" className="max-w-[540px] mx-auto lg:ml-auto lg:mr-0">
                <div className="wl-app-header space-y-3.5 sm:space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[13px] opacity-90 m-0">wellume · Live simulation</p>
                      <p className="text-[26px] sm:text-[28px] font-bold leading-tight m-0">Today</p>
                    </div>
                    <div className="bg-white text-[#151414] rounded-full px-3 sm:px-3.5 py-1.5 text-[13px] font-semibold flex items-center gap-1.5 wl-tabular shrink-0">
                      <Sparkles size={14} className="text-[#C81453]" />
                      <span>14d streak</span>
                    </div>
                  </div>

                  <motion.div
                    key={activeScenario.id}
                    initial={shouldReduceMotion ? false : { opacity: 0.6, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="wl-app-telemetry"
                  >
                    <span>AQI {activeScenario.aqi}</span>
                    <span>UV {activeScenario.uv}</span>
                    <span>{activeScenario.humidity}% Hum</span>
                    <span>{activeScenario.temp}</span>
                  </motion.div>

                  <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center pt-1">
                    {WEEK_DAYS.map((d) => (
                      <div
                        key={d.date}
                        className={`rounded-xl py-1.5 sm:py-2 text-[13px] wl-tabular ${
                          d.active ? 'bg-white text-[#151414] font-semibold' : 'text-white/90'
                        }`}
                      >
                        <div className="opacity-80 text-[13px]">{d.day}</div>
                        <div className="mt-0.5">{d.date}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 sm:p-5 space-y-3.5 sm:space-y-4">
                  {/* AM / PM / Night Segmented Pill */}
                  <div
                    className="grid grid-cols-3 bg-[#ECECE9] p-1 rounded-full gap-1"
                    role="tablist"
                    aria-label="Routine time of day"
                  >
                    {(['Morning', 'Evening', 'Night'] as TimeSlot[]).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        role="tab"
                        aria-selected={timeSlot === slot}
                        onClick={() => setTimeSlot(slot)}
                        className={`min-h-[44px] py-2 px-2 sm:px-3 rounded-full text-[14px] font-semibold cursor-pointer border-0 transition-colors ${
                          timeSlot === slot
                            ? 'bg-white text-[#151414]'
                            : 'bg-transparent text-[#524D4B]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  {/* Routine Steps inside one grouped white panel */}
                  <div className="wl-app-list">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {currentSteps.map((step, idx) => {
                        const done = Boolean(completedIds[step.id]);
                        const toneClass =
                          step.whyTone === 'rose'
                            ? 'wl-why-rose'
                            : step.whyTone === 'shelf'
                              ? 'wl-why-shelf'
                              : 'wl-why-cool';

                        return (
                          <motion.div
                            key={step.id}
                            layout
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                            transition={{
                              duration: 0.28,
                              delay: idx * 0.04,
                              ease: EASE_OUT,
                            }}
                            className="wl-app-step"
                          >
                            <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                              <div className="wl-app-icon-box" aria-hidden="true">
                                {renderStepIcon(step.icon)}
                              </div>
                              <div className="min-w-0 space-y-1">
                                <p className="text-[16px] font-semibold leading-snug m-0 text-[#151414]">
                                  {step.product}
                                </p>
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                  <span className="text-[13px] text-[#524D4B]">{step.role}</span>
                                  <span className={`wl-why-chip ${toneClass}`}>{step.why}</span>
                                  <span className="text-[13px] text-[#524D4B]">
                                    · {step.source}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleStep(step.id)}
                              aria-label={`Mark ${step.product} ${done ? 'incomplete' : 'complete'}`}
                              aria-pressed={done}
                              className="w-11 h-11 -mr-1.5 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-0 bg-transparent"
                            >
                              <span
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                  done
                                    ? 'bg-[#151414] text-white'
                                    : 'bg-[#ECECE9] text-[#ECECE9]'
                                }`}
                              >
                                {done && <Check size={15} strokeWidth={2.5} />}
                              </span>
                            </button>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* 5-Second Check-In */}
                  <div className="bg-white rounded-2xl p-4 border border-[#151414]/6 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[15px] font-semibold text-[#151414]">
                        How does your skin feel?
                      </span>
                      <span className="text-[13px] text-[#524D4B]">5s check-in</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {(['Tight', 'Balanced', 'Oily'] as SkinFeel[]).map((feel) => (
                        <button
                          key={feel}
                          type="button"
                          onClick={() => setSkinFeel(feel)}
                          aria-pressed={skinFeel === feel}
                          className={`min-h-[44px] py-2 px-3 rounded-full text-[14px] font-medium cursor-pointer border-0 transition-colors ${
                            skinFeel === feel
                              ? 'bg-[#151414] text-white'
                              : 'bg-[#ECECE9] text-[#151414]'
                          }`}
                        >
                          {feel}
                        </button>
                      ))}
                    </div>

                    <p className="text-[14px] text-[#524D4B] leading-snug m-0">
                      {CHECKIN_RESPONSES[skinFeel]}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 2: Three Full-Bleed Colour Chapters */}
        <section id="analysis" aria-label="Core capabilities">
          {/* Chapter A — Guided AI Skin Analysis on Mineral Stone */}
          <div className="bg-[#ECECE9] text-[#151414] py-12 md:py-24">
            <div className="wl-wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div ref={portraitRef} className="lg:col-span-5">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.85, ease: EASE_EXPO }}
                  className="overflow-clip rounded-2xl aspect-[4/4] sm:aspect-[4/5] lg:aspect-[3/4]"
                >
                  <motion.img
                    style={
                      disableParallax ? undefined : { y: portraitY, scale: portraitScale }
                    }
                    src={skinDaylightImg}
                    alt="Unretouched natural daylight portrait showing real skin texture along cheek and temple"
                    width={1200}
                    height={1600}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-6">
                  <MaskedHeading className="wl-head" reducedMotion={shouldReduceMotion}>
                    Scan before you guess
                  </MaskedHeading>
                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
                    className="wl-lead max-w-[44ch]"
                  >
                    Real-time lighting and framing checks guide a clean capture before scoring
                    oiliness, dryness, redness, pores, and blemishes.
                  </motion.p>
                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT }}
                    className="wl-body text-[#151414]"
                  >
                    Every scan sits behind a privacy-first camera gate. Immediately after analysis, a
                    “Confirm &amp; Correct” step lets you verify allergies, ingredient sensitivities,
                    pregnancy or nursing status, and product budget before a single routine step is
                    saved.
                  </motion.p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4">
                  {[
                    {
                      title: '5 metrics',
                      desc: 'Oiliness, dryness, redness, pores, blemishes',
                    },
                    {
                      title: 'On-device',
                      desc: 'Framing and lighting check before capture',
                    },
                    {
                      title: '4 filters',
                      desc: 'Allergies, sensitivities, pregnancy, budget',
                      span: true,
                    },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{ duration: 0.55, delay: 0.1 + idx * 0.09, ease: EASE_OUT }}
                      className={item.span ? 'col-span-2 sm:col-span-1' : undefined}
                    >
                      <p className="wl-lead font-semibold wl-tabular leading-none">{item.title}</p>
                      <p className="wl-small text-[#524D4B] mt-1.5">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chapter B — Current Shelf & Gap-Fill Discovery on Deep Berry Crimson */}
          <div className="bg-[#A81449] text-white py-12 md:py-24">
            <div className="wl-wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.8, ease: EASE_EXPO }}
                className="lg:col-span-6 space-y-6"
              >
                <MaskedHeading className="wl-head text-white" reducedMotion={shouldReduceMotion}>
                  Start with your shelf
                </MaskedHeading>
                <p className="wl-lead max-w-[44ch] text-white">
                  Log the cleansers, serums, and sunscreens you already own via search or barcode
                  scan—wellume builds around your stash first.
                </p>
                <p className="wl-body text-white">
                  Most skincare apps try to replace everything in your bathroom cabinet. wellume
                  prioritizes your current shelf inside every morning and evening routine, and only
                  suggests a budget-matched gap-fill product when a functional step is genuinely
                  missing.
                </p>
              </motion.div>

              <div ref={shelfRef} className="lg:col-span-6">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.8, ease: EASE_EXPO }}
                  className="overflow-clip rounded-2xl aspect-[16/10]"
                >
                  <motion.img
                    style={disableParallax ? undefined : { y: shelfY, scale: shelfScale }}
                    src={shelfEditImg}
                    alt="Three frosted glass skincare droppers and a ceramic jar on pale travertine stone in morning light"
                    width={1600}
                    height={900}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Chapter C — Ingredient Safety & Pacing Guardrails on Obsidian Ink */}
          <div className="bg-[#151414] text-[#F7F7F6] py-12 md:py-24">
            <div className="wl-wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div data-ui="wellume-guardrails" className="space-y-3.5 sm:space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-1 sm:pb-2">
                    <span className="text-[16px] font-semibold">Active Safety &amp; Pacing</span>
                    <span className="text-[13px] px-3 py-1 rounded-full bg-[#A81449] text-white font-medium">
                      Conflict blocked
                    </span>
                  </div>

                  {[
                    {
                      title: 'Retinal 0.05% + AHA 10% Toner',
                      tag: 'Same-night clash',
                      tagColor: 'text-[#FF8FB3]',
                      desc: 'Separated onto alternating nights to protect moisture barrier recovery.',
                    },
                    {
                      title: 'Azelaic Acid 10% (Newly logged)',
                      tag: 'Week 1 · 2x/wk',
                      tagColor: 'text-[#C8DFB8]',
                      desc: 'Patch-test prompt active: test inner forearm 48 hours before full face.',
                    },
                    {
                      title: 'Exact evening layering order',
                      tag: '',
                      tagColor: '',
                      desc: 'Oat Milk Cleanser → Panthenol Mist → Azelaic Acid → Ceramide Cream',
                    },
                  ].map((card, idx) => (
                    <motion.div
                      key={card.title}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE_OUT }}
                      className="bg-[#151414] rounded-xl p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[15px] font-semibold">{card.title}</span>
                        {card.tag && (
                          <span className={`text-[13px] ${card.tagColor}`}>{card.tag}</span>
                        )}
                      </div>
                      <p className="text-[14px] text-[#F7F7F6]/80 m-0">{card.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.75, ease: EASE_EXPO }}
                className="lg:col-span-6 space-y-6 order-1 lg:order-2"
              >
                <MaskedHeading
                  className="wl-head text-[#F7F7F6]"
                  reducedMotion={shouldReduceMotion}
                >
                  Layer without harm
                </MaskedHeading>
                <p className="wl-lead max-w-[44ch] text-[#F7F7F6]">
                  Detects clashing active ingredients, maps exact layering order, and slows the
                  rollout of newly scanned actives.
                </p>
                <p className="wl-body text-[#F7F7F6]/85">
                  Adding three strong actives at once is the fastest way to compromise your skin
                  barrier. wellume inspects every ingredient on your shelf, separates harsh pairs
                  across AM/PM or alternating nights, and prompts patch tests before ramp-up.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 3: Daily Check-Ins & Bi-Weekly Re-Scans */}
        <section ref={loopRef} id="loop" className="wl-wrap py-12 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.7, ease: EASE_EXPO }}
              className="lg:col-span-5 lg:sticky lg:top-10 space-y-5 sm:space-y-6"
            >
              <h2 className="wl-head">Daily feel, bi-weekly proof</h2>
              <p className="wl-body text-[#151414]">
                Five-second daily check-ins capture how your barrier actually feels each morning,
                while guided 14-day re-scans measure changes against historical weather and product
                logs.
              </p>

              <figure className="overflow-clip rounded-2xl aspect-[16/10] mt-4">
                <motion.img
                  style={
                    disableParallax ? undefined : { scale: loopImageScale, y: loopImageY }
                  }
                  src={heroDewImg}
                  alt="Fine condensation droplets refracting morning light across glass and stone"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </figure>
            </motion.div>

            <ol className="lg:col-span-7 list-none m-0 p-0 space-y-7 md:space-y-10">
              {LOOP_CADENCE.map((item, idx) => (
                <motion.li
                  key={item.moment}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 40, y: 14 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.65, delay: idx * 0.09, ease: EASE_EXPO }}
                  className="space-y-2.5"
                >
                  <h3 className="wl-lead-display text-[#151414]">{item.moment}</h3>
                  <p className="wl-body text-[#151414]">{item.detail}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section 4: Closing Inverted CTA */}
        <section id="access" className="bg-[#151414] text-[#F7F7F6] py-14 md:py-24">
          <div className="wl-wrap space-y-7 md:space-y-10">
            <MaskedHeading
              className="wl-display text-[#F7F7F6] max-w-[14ch]"
              reducedMotion={shouldReduceMotion}
            >
              Your shelf, today’s air.
            </MaskedHeading>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end"
            >
              <div className="lg:col-span-6 space-y-3">
                <p className="wl-lead text-[#F7F7F6] max-w-[40ch]">
                  Coming soon to iOS and Android—built to adapt daily routines around your shelf and
                  today’s air.
                </p>
              </div>

              <div className="lg:col-span-6">
                <StoreComingSoonRow
                  badgeVariant="dark"
                  noteClassName="text-[#F7F7F6]/85"
                  align="end"
                  appStoreLabel="App Store"
                  playStoreLabel="Google Play"
                />
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <WellumeFooter
        onNavigate={onNavigate}
        links={[
          { label: 'Routine engine', href: '#routine-engine' },
          { label: 'Skin analysis', href: '#analysis' },
          { label: 'Privacy Policy', href: '/wellume/privacy', route: '/wellume/privacy' },
          { label: 'Terms & Conditions', href: '/wellume/terms', route: '/wellume/terms' },
        ]}
      />
    </div>
  );
}
