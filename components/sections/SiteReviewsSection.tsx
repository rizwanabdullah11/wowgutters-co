'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Plus, X, Star, MessageSquareQuote, ArrowRight, ImagePlus, Loader2 } from 'lucide-react';
import { compressImage } from '@/lib/compressImage';
import { FEATURED_GOOGLE_REVIEWS } from '@/constants/googleReviewsData';
import {
  fetchApprovedSiteReviews,
  fetchSitePhoto,
  MAX_PHOTOS_PER_KIND,
  submitSiteReview,
  siteReviewsEnabled,
  type SiteReview,
} from '@/lib/siteReviews';

/**
 * Customer reviews section (Dec 10 2026). Replaces the Elfsight widget on every page.
 *
 * - "Write a review" opens a popup. The review is saved in Firebase (lib/siteReviews.ts) and
 *   appears in the list straight away.
 * - initialReviews come from Firebase at build time (components/sections/CustomerReviews.tsx),
 *   so the text is in the static HTML for Google. The browser then loads the newest list.
 * - Real Google reviews copied into constants/googleReviewsData.ts are shown too.
 * No review count and no Review schema (brand rule, lib/reviewSchema.ts).
 */

type Card = {
  key: string;
  name: string;
  area?: string;
  rating: number;
  text: string;
  date: string;
  google?: boolean;
  beforePhotoIds?: string[];
  afterPhotoIds?: string[];
};
type PhotoRef = { id: string; label: 'Before' | 'After' };

const AVATAR_COLOURS = ['bg-emerald-600', 'bg-sky-600', 'bg-amber-500', 'bg-violet-600', 'bg-rose-500', 'bg-teal-600'];
const PAGE_SIZE = 6;
const LONG_TEXT = 220;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || '?';
}

function avatarColour(name: string): string {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return AVATAR_COLOURS[h % AVATAR_COLOURS.length];
}

function formatMonth(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

function Stars({ rating, size = 'h-4 w-4' }: { rating: number; size?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${size} ${n <= rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

const GOOGLE_CARDS: Card[] = FEATURED_GOOGLE_REVIEWS.map((r) => ({
  key: `google-${r.id}`,
  name: r.authorName,
  area: r.location,
  rating: r.rating,
  text: r.reviewBody,
  date: r.datePublished,
  google: true,
}));

function toCard(r: SiteReview): Card {
  return {
    key: `site-${r.id}`,
    name: r.name,
    area: r.area || undefined,
    rating: r.rating,
    text: r.text,
    date: r.createdAt,
    beforePhotoIds: r.beforePhotoIds,
    afterPhotoIds: r.afterPhotoIds,
  };
}

/** One photo thumbnail, loaded from Firebase when it first comes into view. */
function PhotoThumb({ photo, onOpen }: { photo: PhotoRef; onOpen: (src: string) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const load = () =>
      fetchSitePhoto(photo.id).then((d) => {
        if (cancelled) return;
        if (d) setSrc(d);
        else setFailed(true);
      });
    if (!('IntersectionObserver' in window)) {
      load();
      return () => {
        cancelled = true;
      };
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [photo.id]);
  if (failed) return null;
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => src && onOpen(src)}
      className="relative aspect-square overflow-hidden rounded-lg bg-slate-100"
      aria-label={`View ${photo.label.toLowerCase()} photo`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${photo.label} photo from the customer`} className="h-full w-full object-cover" />
      ) : (
        <Loader2 className="absolute inset-0 m-auto h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
      )}
      <span
        className={`absolute left-1 top-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
          photo.label === 'After' ? 'bg-emerald-600' : 'bg-red-600'
        }`}
      >
        {photo.label}
      </span>
    </button>
  );
}

function PhotoViewer({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Customer photo"
    >
      <button type="button" onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white" aria-label="Close">
        <X className="h-6 w-6" aria-hidden="true" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Customer photo" className="max-h-[88vh] max-w-full rounded-xl object-contain" />
    </div>
  );
}

function ReviewCard({ card }: { card: Card }) {
  const [expanded, setExpanded] = useState(false);
  const [viewing, setViewing] = useState<string | null>(null);
  const long = card.text.length > LONG_TEXT;
  const photos: PhotoRef[] = [
    ...(card.beforePhotoIds ?? []).map((id) => ({ id, label: 'Before' as const })),
    ...(card.afterPhotoIds ?? []).map((id) => ({ id, label: 'After' as const })),
  ];
  return (
    <li className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black text-white ${avatarColour(card.name)}`}
          aria-hidden="true"
        >
          {initials(card.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-bold text-slate-900">{card.name}</p>
          <p className="truncate text-xs text-slate-500">
            {card.area ? `${card.area} · ` : ''}
            {card.date ? <time dateTime={card.date}>{formatMonth(card.date)}</time> : null}
          </p>
        </div>
      </div>
      <div className="mt-3">
        <Stars rating={card.rating} />
      </div>
      <blockquote className={`mt-3 flex-1 text-[15px] leading-relaxed text-slate-700 ${long && !expanded ? 'line-clamp-5' : ''}`}>
        {card.text}
      </blockquote>
      {photos.length > 0 ? (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {photos.map((p) => (
            <PhotoThumb key={p.id} photo={p} onOpen={setViewing} />
          ))}
        </div>
      ) : null}
      {viewing ? <PhotoViewer src={viewing} onClose={() => setViewing(null)} /> : null}
      <div className="mt-3 flex items-center justify-between gap-2">
        {long ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-sm font-bold text-emerald-700 hover:underline"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        ) : (
          <span />
        )}
        {card.google ? <span className="text-xs font-semibold text-slate-500">Google review</span> : null}
      </div>
    </li>
  );
}

export default function SiteReviewsSection({
  headingId,
  heading = 'What our customers say',
  initialReviews = [],
  showHeading = true,
  showAll = false,
  showAllLink = true,
}: {
  headingId?: string;
  heading?: string;
  initialReviews?: SiteReview[];
  /** false when the page already has its own heading above (e.g. /quote/, /reviews/). */
  showHeading?: boolean;
  /** /reviews/ lists every review at once. */
  showAll?: boolean;
  /** "See all reviews" link to /reviews/ (hidden on /reviews/ itself). */
  showAllLink?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reviews, setReviews] = useState<SiteReview[]>(initialReviews);
  const [visible, setVisible] = useState(showAll ? Number.MAX_SAFE_INTEGER : PAGE_SIZE);
  const [open, setOpen] = useState(false);

  // Refresh from Firebase when the section comes near the screen, so new reviews show without a rebuild.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !siteReviewsEnabled) return;
    let cancelled = false;
    const load = () =>
      fetchApprovedSiteReviews().then((r) => {
        if (!cancelled && r) setReviews(r);
      });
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
      { rootMargin: '400px 0px' }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  const cards: Card[] = [...reviews.map(toCard), ...GOOGLE_CARDS];
  const shown = cards.slice(0, visible);

  return (
    <div ref={rootRef}>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          {showHeading ? (
            <>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Customer reviews</p>
              <h2 id={headingId} className="mt-2 text-3xl md:text-4xl font-black text-slate-900">
                {heading}
              </h2>
            </>
          ) : null}
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 ring-1 ring-amber-200">
            <Stars rating={5} />
            <span className="text-sm font-bold text-slate-800">Rated 4.9★ on Google</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-emerald-600 px-6 py-3 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 md:self-auto"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
            <Plus className="h-4 w-4" aria-hidden="true" />
          </span>
          Write a review
        </button>
      </div>

      {cards.length > 0 ? (
        <>
          <ul className="m-0 mt-8 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((c) => (
              <ReviewCard key={c.key} card={c} />
            ))}
          </ul>
          {cards.length > visible ? (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-full border-2 border-slate-300 bg-white px-6 py-3 font-bold text-slate-800 hover:border-emerald-500 hover:text-emerald-700"
              >
                Show more reviews
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="mt-8 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 text-center">
          <MessageSquareQuote className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
          <p className="mt-3 text-lg font-black text-slate-900">Had your gutters cleaned by us?</p>
          <p className="mt-1 text-slate-600">Be the first to leave a review on our website.</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Write a review
          </button>
        </div>
      )}

      {showAllLink ? (
        <p className="mt-6 text-center">
          <Link
            href="/reviews/"
            className="inline-flex items-center gap-2 font-bold text-emerald-700 underline-offset-2 hover:underline"
          >
            See all customer reviews
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      ) : null}

      {open ? (
        <ReviewPopup
          onClose={() => setOpen(false)}
          onSaved={(r) => {
            setReviews((list) => [r, ...list.filter((x) => x.id !== r.id)]);
            setVisible((v) => Math.max(v, showAll ? Number.MAX_SAFE_INTEGER : PAGE_SIZE));
          }}
        />
      ) : null}
    </div>
  );
}

function ReviewPopup({ onClose, onSaved }: { onClose: () => void; onSaved: (r: SiteReview) => void }) {
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState('');
  const [website, setWebsite] = useState(''); // honeypot: hidden from people, bots fill it in
  const [beforePhotos, setBeforePhotos] = useState<string[]>([]);
  const [afterPhotos, setAfterPhotos] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);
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

  function fail(message: string) {
    setError(message);
    setStatus('error');
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (website) return setStatus('done'); // silently drop bot submissions
    if (name.trim().length < 2) return fail('Please enter your name.');
    if (text.trim().length < 10) return fail('Please write at least a sentence (10 characters or more).');
    setStatus('sending');
    setError('');
    try {
      const saved = await submitSiteReview({ name, area, rating, text, beforePhotos, afterPhotos });
      onSaved(saved);
      setStatus('done');
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Sorry, something went wrong.');
    }
  }

  const labels = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
  const shownRating = hover || rating;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-slate-900/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-popup-title"
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 pb-5 pt-6 text-white">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <p id="review-popup-title" className="pr-10 text-2xl font-black">
            {status === 'done' ? 'Thank you!' : 'Leave a review'}
          </p>
          <p className="mt-1 text-sm text-emerald-50">
            {status === 'done' ? 'Your review is now on our website.' : 'Tell others how your gutter clean went.'}
          </p>
        </div>

        {status === 'done' ? (
          <div className="px-6 py-8 text-center">
            <p className="text-slate-600">Thanks for taking the time to tell others about your clean.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-700"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="px-6 pb-6 pt-5">
            <fieldset>
              <legend className="text-sm font-bold text-slate-800">Your rating</legend>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      aria-label={`${n} star${n > 1 ? 's' : ''}`}
                      aria-pressed={rating === n}
                      className="rounded p-0.5 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-9 w-9 ${n <= shownRating ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-300'}`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-600">{labels[shownRating]}</span>
              </div>
            </fieldset>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold text-slate-800">
                Your name
                <input
                  ref={firstField}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                  autoComplete="name"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-normal focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  placeholder="e.g. Sarah K."
                />
              </label>
              <label className="block text-sm font-bold text-slate-800">
                Your area <span className="font-normal text-slate-500">(optional)</span>
                <input
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  maxLength={60}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-normal focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  placeholder="e.g. Harborne"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-bold text-slate-800">
              Your review
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={1000}
                rows={5}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-normal focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="What did we do, and how did it go?"
              />
              <span className="mt-1 block text-right text-xs font-normal text-slate-400">{text.length}/1000</span>
            </label>

            <div className="mt-4">
              <p className="text-sm font-bold text-slate-800">
                Photos <span className="font-normal text-slate-500">(optional, up to {MAX_PHOTOS_PER_KIND} before and {MAX_PHOTOS_PER_KIND} after)</span>
              </p>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <PhotoPicker
                  label="Before"
                  photos={beforePhotos}
                  setPhotos={setBeforePhotos}
                  busy={processing}
                  setBusy={setProcessing}
                  onError={fail}
                />
                <PhotoPicker
                  label="After"
                  photos={afterPhotos}
                  setPhotos={setAfterPhotos}
                  busy={processing}
                  setBusy={setProcessing}
                  onError={fail}
                />
              </div>
            </div>

            {/* Honeypot: hidden from people */}
            <label className="hidden" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>

            {status === 'error' && error ? (
              <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === 'sending' || processing}
              className="mt-4 w-full rounded-full bg-emerald-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 disabled:opacity-60"
            >
              {status === 'sending'
                ? beforePhotos.length + afterPhotos.length > 0
                  ? 'Uploading photos…'
                  : 'Sending…'
                : 'Post review'}
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              We only show your name, area, review and photos. Please do not include house numbers or faces.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function PhotoPicker({
  label,
  photos,
  setPhotos,
  busy,
  setBusy,
  onError,
}: {
  label: 'Before' | 'After';
  photos: string[];
  setPhotos: (fn: (p: string[]) => string[]) => void;
  busy: boolean;
  setBusy: (b: boolean) => void;
  onError: (msg: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const full = photos.length >= MAX_PHOTOS_PER_KIND;

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const room = MAX_PHOTOS_PER_KIND - photos.length;
    const chosen = Array.from(files).slice(0, room);
    setBusy(true);
    try {
      for (const file of chosen) {
        const data = await compressImage(file);
        setPhotos((p) => (p.length < MAX_PHOTOS_PER_KIND ? [...p, data] : p));
      }
      if (files.length > room) onError(`Only ${MAX_PHOTOS_PER_KIND} ${label.toLowerCase()} photos can be added.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'That photo could not be added.');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 p-3">
      <p className={`text-xs font-bold uppercase tracking-wide ${label === 'After' ? 'text-emerald-700' : 'text-red-600'}`}>{label}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {photos.map((src, i) => (
          <div key={i} className="relative aspect-square overflow-hidden rounded-lg bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${label} photo ${i + 1}`} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
              className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white"
              aria-label={`Remove ${label.toLowerCase()} photo ${i + 1}`}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
        {!full ? (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-slate-300 text-slate-500 hover:border-emerald-500 hover:text-emerald-700 disabled:opacity-60"
            aria-label={`Add ${label.toLowerCase()} photos`}
          >
            {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <ImagePlus className="h-5 w-5" aria-hidden="true" />}
            <span className="text-[11px] font-semibold">Add</span>
          </button>
        ) : null}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => onFiles(e.target.files)}
      />
    </div>
  );
}
