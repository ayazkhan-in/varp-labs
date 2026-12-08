import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import wellumeLogo from '../../assets/wellume-logo.png';
import { WellumeFooter } from '../components/wellume/WellumeShared';
import './wellume.css';

interface WellumeLegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

const PRIVACY_SECTIONS = [
  {
    title: 'Information We Collect',
    body: 'When you use wellume, we collect only the information required to build and adapt your daily skincare routine: (a) Guided Selfie Analysis frames and the five resulting skin scores (oiliness, dryness, redness, pores, and blemishes); (b) Confirm & Correct inputs you explicitly provide, including allergies, ingredient sensitivities, pregnancy or nursing status, and budget tier; (c) Current Shelf logs from product searches or barcode scans; (d) 5-second daily skin-feel check-ins and 14-day re-scan comparisons; and (e) approximate location coordinates when you enable local weather sync.',
  },
  {
    title: 'Camera, Selfie Analysis & Biometric Notice',
    body: 'Real-time lighting and framing checks execute locally on your device prior to capture so you can take a clear photograph in natural light. Captured selfie images are analyzed solely to evaluate visible skin characteristics (oiliness, dryness, redness, pores, and blemishes). wellume does not perform facial recognition, does not build biometric advertising profiles, and never sells or licenses your photographs to third parties or external ad networks.',
  },
  {
    title: 'Environmental & Location Sync',
    body: 'To adapt morning, evening, and night routines to live local humidity, AQI/PM2.5, UV index, and temperature, wellume requests approximate location permission. Coordinates are used strictly to query weather and air-quality telemetry and attach contextual explanations to your daily steps. Location history is never sold to data brokers.',
  },
  {
    title: 'How We Use & Protect Your Data',
    body: 'Your shelf inventory, sensitivities, weather readings, and daily check-ins are used exclusively to assemble safe layering orders, flag clashing active ingredients, prompt patch tests for newly logged actives, recommend budget-matched gap-fill options when a functional step is missing, and display your bi-weekly skin progress. All account records are encrypted in transit (TLS) and at rest.',
  },
  {
    title: 'Account & Data Deletion',
    body: 'You may permanently delete your wellume account and all associated selfie analysis scores, skin check-ins, shelf product logs, sensitivity preferences, and historical weather comparisons at any time. To request account deletion, email Varp Labs support at hello@varplabs.com from your registered email address with the subject "Delete my wellume account". Once verified, we permanently erase your account and personal data within 7 business days, except where retention is strictly required by law.',
  },
  {
    title: 'Retention & Device Permissions',
    body: 'Temporary framing previews used to check lighting are discarded immediately on-device. You can revoke camera or location permissions at any time inside your iOS or Android system settings; disabling location limits live environmental routine adjustments unless a city is set manually.',
  },
  {
    title: 'Children’s Privacy & Updates',
    body: 'wellume is not directed to children under 13 (or the minimum digital consent age in your jurisdiction), and we do not knowingly collect personal information from children. If we update this Privacy Policy, we will revise the effective date above and notify active users in-app for material changes.',
  },
];

const TERMS_SECTIONS = [
  {
    title: 'Acceptance of Terms',
    body: 'By downloading, accessing, or using the wellume mobile application or website (operated by Varp Labs), you agree to these Terms & Conditions. If you do not agree, do not use the service.',
  },
  {
    title: 'Cosmetic Guidance Only — Not Medical Advice',
    body: 'wellume is an informational cosmetic skincare organizer and weather-adaptive routine tool. Skin scores, "Why" adjustment notes, layering order maps, and ingredient alerts are for cosmetic planning only and do not constitute medical diagnosis, treatment, or dermatological advice. Always consult a qualified dermatologist or healthcare provider for persistent skin conditions, infections, or adverse reactions.',
  },
  {
    title: 'Patch Testing & Ingredient Guardrails',
    body: 'While wellume screens logged products for common clashing active ingredients and prompts slow rollouts for newly introduced actives, cosmetic tolerances vary by individual and formulation. You are responsible for reading full manufacturer packaging and performing a patch test before applying new products to your face.',
  },
  {
    title: 'Allergies, Sensitivities & Pregnancy/Nursing Inputs',
    body: 'Ingredient filtering relies on the allergies, sensitivities, and pregnancy or nursing status you confirm during onboarding and shelf logging. Always verify complete ingredient (INCI) lists directly on product labels prior to use, especially during pregnancy or nursing.',
  },
  {
    title: 'Acceptable Use & Intellectual Property',
    body: 'wellume, its environmental routine engine, user interface, brand marks, and software are the intellectual property of Varp Labs. You are granted a personal, non-transferable, non-commercial license to use the app and may not copy, scrape, reverse-engineer, or redistribute the service.',
  },
  {
    title: 'Account Termination & Support',
    body: 'You may stop using wellume at any time. For support inquiries or account closure, contact Varp Labs at hello@varplabs.com. Varp Labs may suspend accounts that abuse or attempt to compromise the service, and may update or discontinue features with reasonable notice.',
  },
  {
    title: 'Limitation of Liability',
    body: 'To the maximum extent permitted by applicable law, Varp Labs provides wellume "as is" without warranties of any kind and is not liable for indirect, incidental, or consequential damages arising from cosmetic product selection or reliance on environmental estimates.',
  },
];

export default function WellumeLegalPage({ mode, onNavigate }: WellumeLegalPageProps) {
  const isPrivacy = mode === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevColor = document.body.style.color;
    document.body.style.backgroundColor = '#F7F7F6';
    document.body.style.color = '#151414';
    return () => {
      document.body.style.backgroundColor = prevBg;
      document.body.style.color = prevColor;
    };
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="wellume-page" id="top">
      {/* Standalone wellume Header — links only within wellume */}
      <header className="w-full py-4 sm:py-5">
        <div className="wl-wrap flex items-center justify-between gap-4 sm:gap-6">
          <a
            href="/wellume"
            onClick={(e) => handleLink(e, '/wellume')}
            className="flex items-center gap-2.5 no-underline text-[#151414] shrink-0"
          >
            <img
              src={wellumeLogo}
              alt="wellume icon"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg block"
            />
            <span className="wl-body font-semibold tracking-tight">wellume</span>
          </a>

          <div className="flex items-center">
            <nav
              aria-label="wellume legal navigation"
              className="flex items-center gap-4 sm:gap-6 wl-small font-medium"
            >
              <a
                href="/wellume"
                onClick={(e) => handleLink(e, '/wellume')}
                className="wl-link inline-flex items-center min-h-[44px]"
              >
                Overview
              </a>
              <a
                href="/wellume/privacy"
                onClick={(e) => handleLink(e, '/wellume/privacy')}
                className={`wl-link inline-flex items-center min-h-[44px] ${
                  isPrivacy ? 'font-semibold' : ''
                }`}
              >
                Privacy
              </a>
              <a
                href="/wellume/terms"
                onClick={(e) => handleLink(e, '/wellume/terms')}
                className={`wl-link inline-flex items-center min-h-[44px] ${
                  !isPrivacy ? 'font-semibold' : ''
                }`}
              >
                Terms
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="wl-wrap pt-6 sm:pt-8 md:pt-14 pb-12 md:pb-20">
        <div className="space-y-8 md:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <div className="lg:col-span-6 overflow-hidden pb-[0.12em] -mb-[0.12em]">
              <motion.h1
                initial={shouldReduceMotion ? false : { y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="wl-display text-[#151414]"
              >
                {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
              </motion.h1>
            </div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-2"
            >
              <p className="wl-lead text-[#151414]">
                {isPrivacy
                  ? 'How wellume handles selfie analysis, weather location sync, shelf logs, and account deletion.'
                  : 'Terms governing personal use of the wellume application operated by Varp Labs.'}
              </p>
              <p className="wl-small text-[#524D4B]">
                Effective December 8, 2026 · wellume by Varp Labs · Support:{' '}
                <a href="mailto:hello@varplabs.com" className="wl-link text-[#151414] font-medium">
                  hello@varplabs.com
                </a>
              </p>
            </motion.div>
          </div>

          <div className="space-y-9 md:space-y-14 pt-2 sm:pt-4">
            {sections.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline"
              >
                <div className="lg:col-span-5">
                  <h2 className="wl-lead-display text-[#151414]">{item.title}</h2>
                </div>
                <div className="lg:col-span-7">
                  <p className="wl-body text-[#151414]">{item.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      <WellumeFooter
        onNavigate={onNavigate}
        links={[
          { label: 'Overview', href: '/wellume', route: '/wellume' },
          { label: 'Privacy Policy', href: '/wellume/privacy', route: '/wellume/privacy' },
          { label: 'Terms & Conditions', href: '/wellume/terms', route: '/wellume/terms' },
        ]}
      />
    </div>
  );
}
