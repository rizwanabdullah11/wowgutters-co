'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Plus, X, Star } from 'lucide-react';
import { FEATURED_GOOGLE_REVIEWS } from '@/constants/googleReviewsData';
import { GOOGLE_BUSINESS_PROFILE } from '@/lib/businessDetails';
import {
  fetchApprovedSiteReviews,
  submitSiteReview,
  siteReviewsEnabled,
  type SiteReview,
} from '@/lib/siteReviews';

/**
 * "What our customers say" section (Dec 9 2026).
 *
 * - The + button opens a popup where a customer writes a review. It is saved in Firebase
 *   Firestore (collection "siteReviews") with approved = false (lib/siteReviews.ts, firestore.rules).
 * - Reviews the owner approves in the Firebase console are listed here, newest first.
 * - Real Google reviews copied into constants/googleReviewsData.ts are listed too. Those are
 *   rendered on the server, so they are in the static HTML that Googlebot reads.
 * No review count and no Review schema (lib/reviewSchema.ts).
 */

type Card = { id: string; name: string; area?: string; rating: number; text: string; date: string; source: string };

function formatMonth(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-amber-500" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(rating)}
      <span className="opacity-25">{'★'.repeat(5 - rating)}</span>
    </span>
  );
}

const STATIC_CARDS: Card[] = FEATURED_GOOGLE_REVIEWS.map((r) => ({
  id: r.id,
  name: r.authorName,
  area: r.location,
  rating: r.rating,
  text: r.reviewBody,
  date: r.datePublished,
  source: 'Google',
}));

export default function CustomerReviewsToggle({
  headingId,
  heading = 'What our customers say',
}: {
  headingId: string;
  heading?: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [siteReviews, setSiteReviews] = useState<SiteReview[]>([]);
  const [open, setOpen] = useState(false);

  // Load approved reviews when the section comes near the screen (saves a request on short visits).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !siteReviewsEnabled) return;
    let cancelled = false;
    const load = () => fetchApprovedSiteReviews().then((r) => !cancelled && setSiteReviews(r));
    if (!('IntersectionObserver' in window)) {
      load();
      return () => {
        cancelled = true;
      };
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  const cards: Card[] = [
    ...siteReviews.map((r) => ({
      id: r.id,
      name: r.name,
      area: r.area || undefined,
      rating: r.rating,
      text: r.text,
      date: r.createdAt,
      source: 'Website',
    })),
    ...STATIC_CARDS,
  ];

  return (
    <div ref={sectionRef} className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 id={headingId} className="text-xl md:text-2xl font-black text-slate-900">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-slate-600">Rated 4.9★ on Google. Had a clean with us? Tap + to leave a review.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow hover:bg-emerald-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          aria-label="Write a review"
          aria-haspopup="dialog"
        >
          <Plus className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {cards.length > 0 ? (
        <ul className="m-0 mt-5 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={`${c.source}-${c.id}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <Stars rating={c.rating} />
              <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">“{c.text}”</blockquote>
              <p className="mt-4 text-sm font-bold text-slate-900">
                {c.name}
                {c.area ? <span className="font-normal text-slate-500"> · {c.area}</span> : null}
              </p>
              <p className="text-xs text-slate-500">
                {c.date ? <time dateTime={c.date}>{formatMonth(c.date)}</time> : null}
                {c.source === 'Google' ? ' · Google review' : ''}
              </p>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="mt-5 text-sm text-slate-600">
        <a
          href={GOOGLE_BUSINESS_PROFILE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-emerald-700 underline underline-offset-2"
        >
          Read all our reviews on Google
        </a>
      </p>

      {open ? <ReviewPopup onClose={() => setOpen(false)} /> : null}
    </div>
  );
}

function ReviewPopup({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [website, setWebsite] = useState(''); // honeypot: hidden from people, bots fill it in
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (website) {
      setStatus('done'); // silently drop bot submissions
      return;
    }
    if (name.trim().length < 2) return setError('Please enter your name.'), setStatus('error');
    if (text.trim().length < 10) return setError('Please write at least a sentence about the job.'), setStatus('error');
    setStatus('sending');
    setError('');
    try {
      await submitSiteReview({ name, area, rating, text });
      setStatus('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sorry, something went wrong.');
      setStatus('error');
    }
  }

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-popup-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100"
          aria-label="Close"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {status === 'done' ? (
          <div className="py-6 text-center">
            <p id="review-popup-title" className="text-2xl font-black text-slate-900">Thank you!</p>
            <p className="mt-3 text-slate-600">
              Your review has been sent. It will appear on the website once we have checked it.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <p id="review-popup-title" className="pr-8 text-2xl font-black text-slate-900">Leave a review</p>
            <p className="mt-1 text-sm text-slate-600">Tell others how your gutter clean went.</p>

            <fieldset className="mt-5">
              <legend className="text-sm font-bold text-slate-800">Your rating</legend>
              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    aria-label={`${n} star${n > 1 ? 's' : ''}`}
                    aria-pressed={rating === n}
                    className="p-1"
                  >
                    <Star
                      className={`h-8 w-8 ${n <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="mt-4 block text-sm font-bold text-slate-800">
              Your name
              <input
                ref={firstField}
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={60}
                autoComplete="name"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal focus:border-emerald-500 focus:outline-none"
                placeholder="e.g. Sarah K."
              />
            </label>

            <label className="mt-4 block text-sm font-bold text-slate-800">
              Your area <span className="font-normal text-slate-500">(optional)</span>
              <input
                value={area}
                onChange={(e) => setArea(e.target.value)}
                maxLength={60}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal focus:border-emerald-500 focus:outline-none"
                placeholder="e.g. Harborne"
              />
            </label>

            <label className="mt-4 block text-sm font-bold text-slate-800">
              Your review
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={1000}
                rows={5}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal focus:border-emerald-500 focus:outline-none"
                placeholder="What did we do, and how did it go?"
              />
            </label>

            {/* Honeypot: hidden from people */}
            <label className="hidden" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>

            {status === 'error' && error ? (
              <p className="mt-3 text-sm font-semibold text-red-600" role="alert">{error}</p>
            ) : null}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-5 w-full rounded-full bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send review'}
            </button>
            <p className="mt-3 text-xs text-slate-500">
              Reviews are checked before they appear. We only show your name and area.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
