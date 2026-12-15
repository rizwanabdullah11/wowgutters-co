'use client';

import { useEffect, useRef, useState } from 'react';
import HeroVideo from '@/components/media/HeroVideo';
import Link from 'next/link';

// Keep these outside the component so they are stable in production builds.
const HERO_VIDEO_PRIMARY = '/gutter-final-video.mp4';
/** 432px, no audio, ~1.3 MB (full file is 5.3 MB) — phones and tablets. */
const HERO_VIDEO_MOBILE = '/gutter-final-video-mobile.mp4';

// Rotating headlines — location-first for local SEO. Option A: the homepage targets
// "gutter cleaning birmingham"; /gutter-cleaning-birmingham/ covers districts & postcodes (lib/birminghamFocus.ts).
const HERO_HEADLINES = [
  {
    prefix: 'Trusted',
    service: 'Gutter Cleaning',
    highlight: 'Specialists in the West Midlands',
    bottom: 'Fast • Fully Insured • Same Day Booking',
  },
  {
    prefix: 'Local',
    service: 'Roofline',
    highlight: 'Experts',
    bottom: 'Same Day Booking',
  },
  {
    prefix: 'Request Your',
    service: 'FREE',
    highlight: 'Instant Quote',
    bottom: 'Book Online',
  },
] as const;

export default function HeroSection() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const headlineTimeoutRef = useRef<number | null>(null);
  const headlineIntervalRef = useRef<number | null>(null);

  // Headline switching (use a stable interval + internal timeout for animation)
  useEffect(() => {
    // Ensure we never create multiple timers (production builds sometimes remount during route transitions).
    if (headlineIntervalRef.current) {
      window.clearInterval(headlineIntervalRef.current);
    }

    headlineIntervalRef.current = window.setInterval(() => {
      setIsAnimating(true);

      if (headlineTimeoutRef.current) {
        window.clearTimeout(headlineTimeoutRef.current);
      }

      headlineTimeoutRef.current = window.setTimeout(() => {
        setHeadlineIndex((prev) => (prev + 1) % HERO_HEADLINES.length);
        setIsAnimating(false);
      }, 450);
    }, 3200);

    return () => {
      if (headlineIntervalRef.current) {
        window.clearInterval(headlineIntervalRef.current);
        headlineIntervalRef.current = null;
      }
      if (headlineTimeoutRef.current) {
        window.clearTimeout(headlineTimeoutRef.current);
        headlineTimeoutRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <section className="hero-section">
        {/* Video Background */}
        <div className="hero-video-wrapper">
          {/* LCP: responsive still; video loads on desktop only, after page load */}
          <HeroVideo src={HERO_VIDEO_PRIMARY} mobileSrc={HERO_VIDEO_MOBILE} className="hero-video" />
          {/* Advanced Gradient Overlay for better text legibility */}
          <div className="hero-overlay"></div>
        </div>

        {/* Main Content */}
        <div className="hero-content">
          <div className="hero-container">

            {/* Top Badge */}
            {/* <div className="hero-badge animate-fade-in-up">
              <ShieldCheck className="w-4 h-4 text-[#19C58B]" />
              <span className="hero-badge-text">Award-Winning Specialists • UK Wide</span>
            </div> */}

            {/* Dynamic Headline — the rotating headlines have different line counts on
                mobile, which pushed the text below up/down every 3s (homepage CLS 0.12).
                Invisible copies of every headline share one grid cell with the real <h1>,
                so the block always keeps the height of the tallest headline. */}
            <div className="hero-title-stack">
              {HERO_HEADLINES.map((h) => (
                <div key={h.prefix} className="hero-title hero-title-sizer" aria-hidden="true">
                  <span className="title-prefix">{h.prefix}</span>{' '}
                  <span className="title-service">{h.service}</span>
                  {h.highlight ? (
                    <>
                      {' '}
                      <span className="title-highlight">{h.highlight}</span>
                    </>
                  ) : null}
                  {' '}{' '}<br />
                  <span className="title-bottom">{h.bottom}</span>
                </div>
              ))}
              {/* SEO (Dec 2026): only the headline words are the <h1>; the tagline line sits outside it. Same look. */}
              <div className="hero-title animate-fade-in-up delay-100">
                <div className={`headline-slider ${isAnimating ? 'headline-hidden' : 'headline-visible'}`}>
                  <h1 style={{ display: 'inline', font: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit', margin: 0, padding: 0 }}>
                    <span className="title-prefix">{HERO_HEADLINES[headlineIndex].prefix}</span>{' '}
                    <span className="title-service">{HERO_HEADLINES[headlineIndex].service}</span>
                    {HERO_HEADLINES[headlineIndex].highlight && (
                      <>
                        {' '}
                        <span className="title-highlight">
                          {HERO_HEADLINES[headlineIndex].highlight}
                        </span>
                      </>
                    )}
                  </h1>
                  {' '}<br />
                  <span className="title-bottom">
                    {HERO_HEADLINES[headlineIndex].bottom}
                  </span>
                </div>
              </div>
            </div>

            {/* Subtext */}
            <p className="hero-subtitle animate-fade-in-up delay-200">
              Gutter cleaning in Birmingham from £100 — rated 4.9★ on Google, with ground-level vacuum clearing, downpipe checks and before &amp; after photos across the West Midlands. Find your district on our{' '}
              <Link href="/gutter-cleaning-birmingham/" className="underline underline-offset-2 font-bold text-white">Birmingham areas and postcodes</Link> page.
            </p>

            {/* CTA Row */}
            <div className="hero-cta-row animate-fade-in-up delay-300">
              <button
                type="button"
                data-static-quote-open
                data-analytics-event="quote_open"
                data-analytics-label="hero_primary"
                aria-haspopup="dialog"
                aria-controls="wow-cta-dialog"
                className="hero-primary-btn"
              >
                <span className="btn-arrow">&#9658;</span>
                <span className="btn-label">
                  Get A <span className="btn-free">FREE</span> Quote
                </span>
              </button>

              <Link
                href="/gutter-cleaning-calculator/"
                data-analytics-event="calculator_open"
                data-analytics-label="hero_secondary"
                className="btn-secondary"
              >
                Get your price in 30 seconds
              </Link>

            </div>

          </div>
        </div>

        {/* Decorative Bottom Wave */}
        <div className="hero-wave-bottom">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 C480,0 960,0 1440,60 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      <style>{`
        .hero-section {
          position: relative;
          height: 90vh;
          min-height: 700px;
          display: flex;
          align-items: center;
          overflow: hidden;
          background-color: #0f172a;
        }
        @media (max-width: 768px) {
          .hero-section {
            /* Reduce bottom empty space on mobile (fixed WhatsApp bar + iOS browser UI). */
            height: calc(100svh - 90px);
            min-height: 540px;
            align-items: flex-start;
            padding-top: 42px; /* reliable spacing below fixed navbar in build */
          }
        }

        .hero-video-wrapper {
          position: absolute;
          inset: 0;
          z-index: 1;
        }
        .hero-poster-fallback,
        .hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .hero-poster-fallback {
          z-index: 1;
        }
        .hero-video {
          z-index: 2;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(15, 23, 42, 0.75) 0%,
            rgba(15, 23, 42, 0.65) 50%,
            rgba(15, 23, 42, 0.85) 100%
          );
        }

        /* Content */
        .hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          padding: 0 24px;
        }
        @media (max-width: 768px) {
          .hero-content {
            padding: 18px 16px 0;
          }
        }
        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Badge */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 8px 20px;
          border-radius: 100px;
          backdrop-filter: blur(10px);
          margin-bottom: 20px;
        }
        .hero-badge-text {
          color: white;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        /* Title */
        /* Dec 11 2026: font size lives on the block, so the spaces between the coloured words are full size
           (they were 16px, so "Your FREE Instant" ran together). */
        .hero-title {
          margin: 0 0 20px 0;
          font-size: clamp(2.1rem, 4.2vw, 3.6rem);
          font-weight: 800;
          line-height: 1.1;
          text-wrap: balance;
          color: white;
          text-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .hero-title-stack {
          display: grid;
          margin: 0 0 20px 0;
        }
        .hero-title-stack > * {
          grid-area: 1 / 1;
          margin: 0;
          align-self: center; /* shorter headlines sit in the middle, not with a gap below */
        }
        .hero-title-sizer {
          visibility: hidden;
          pointer-events: none;
          user-select: none;
        }
        .headline-slider {
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .headline-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .headline-hidden {
          opacity: 0;
          transform: translateY(15px);
        }

        .title-prefix {
          font-size: clamp(2.1rem, 4.2vw, 3.6rem);
          font-weight: 800;
        }
        .title-service {
          font-size: clamp(2.1rem, 4.2vw, 3.6rem);
          font-weight: 800;
          color: #19C58B;
        }
        .title-secondary {
          font-size: clamp(2.1rem, 4.2vw, 3.6rem);
          font-weight: 800;
        }
        .title-highlight {
          font-size: clamp(2.1rem, 4.2vw, 3.6rem);
          font-weight: 800;
          color: #2DD4BF;
        }
        .title-bottom {
          display: block;
          font-size: clamp(2.3rem, 4.6vw, 4.3rem);
          font-weight: 850;
          margin-top: 6px;
        }

        /* Subtitle */
        .hero-subtitle {
          color: rgba(255, 255, 255, 0.85);
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          max-width: 800px;
          margin: 0 0 20px 0;
          line-height: 1.6;
          font-weight: 500;
        }

        /* CTA Row */
        .hero-cta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 14px;
          width: 100%;
          max-width: 720px;
        }

        .hero-primary-btn {
          width: auto;
          min-width: 260px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          background: linear-gradient(135deg, #19C58B 0%, #14B27D 100%);
          padding: 13px 28px;
          border-radius: 100px;
          border: none;
          font: inherit;
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(25,197,139, 0.3);
          position: relative;
          overflow: hidden;
        }
        .hero-primary-btn:hover {
          background: #19C58B;
          transform: translateY(-3px);
          box-shadow: 0 14px 35px rgba(25,197,139, 0.55);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 26px;
          border-radius: 100px;
          border: 1.5px solid rgba(255, 255, 255, 0.65);
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(8px);
          color: #ffffff;
          font-size: clamp(1rem, 1.8vw, 1.15rem);
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.22);
          border-color: #ffffff;
          transform: translateY(-3px);
        }
        @media (max-width: 768px) {
          .hero-cta-row {
            gap: 10px;
          }
          .hero-primary-btn,
          .btn-secondary {
            width: 100%;
            max-width: 340px;
            padding: 11px 20px;
          }
        }

        .btn-arrow {
          color: white;
          font-size: 1.4rem;
          line-height: 1;
          flex-shrink: 0;
        }
        .btn-label {
          color: white;
          font-size: clamp(1.2rem, 2.2vw, 1.5rem);
          font-weight: 750;
          letter-spacing: 0.3px;
        }
        .btn-free {
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .hero-reviews-box {
          flex: 1;
          min-width: 280px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 18px 32px;
          border-radius: 100px;
          backdrop-filter: blur(12px);
        }
        .stars-row {
          display: flex;
          gap: 6px;
          margin-bottom: 4px;
        }
        .reviews-text {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .reviews-score {
          color: white;
          font-weight: 800;
          font-size: 1rem;
        }
        .reviews-count {
          color: rgba(255,255,255,0.7);
          font-size: 0.9rem;
          font-weight: 500;
        }

        /* Wave Bottom */
        .hero-wave-bottom {
          position: absolute;
          bottom: -1px; /* fix subpixel rendering issues */
          left: 0;
          right: 0;
          line-height: 0;
          z-index: 10;
        }
        .hero-wave-bottom svg {
          width: 100%;
          height: 60px;
          display: block;
        }

        /* Animations */
        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
