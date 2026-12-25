import React, { useEffect, useRef, useState } from 'react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { ArrowLeft, ArrowRight, ExternalLink, MapPin, Star } from 'lucide-react';
import {
  OUTLET_REVIEW_SUMMARY,
  OUTLETS,
  STATIC_GOOGLE_REVIEWS,
  type OutletLocation,
} from '../data/waffleData';

interface GooglePlaceReview {
  authorAttribution?: {
    displayName?: string | null;
    uri?: string | null;
    photoURI?: string | null;
  } | null;
  rating?: number | null;
  relativePublishTimeDescription?: string | null;
  text?: string | null;
}

interface GooglePlaceResult {
  displayName?: string | null;
  formattedAddress?: string | null;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsURI?: string | null;
  reviews?: GooglePlaceReview[] | null;
}

interface FetchedReview {
  authorName: string;
  authorUri?: string;
  authorPhotoUri?: string;
  rating: number;
  relativeTime?: string;
  text: string;
}

interface PlaceReviewBundle {
  placeName: string;
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri: string;
  reviews: FetchedReview[];
}

export interface ReviewCardData {
  id: string;
  author: string;
  meta: string;
  authorUri?: string;
  authorPhotoUri?: string;
  avatarBg: string;
  rating: number;
  timeAgo: string;
  text: string;
  outletTag?: string;
}

const MEMORY_REVIEW_CACHE: Record<string, PlaceReviewBundle> = {};
const MEMORY_ERROR_CACHE: Record<string, string> = {};
const SESSION_CALL_KEY = 'wi_places_session_calls_v1';
const MAX_CALLS_PER_BROWSER_SESSION = 4;

function getSessionCache(outletId: string): PlaceReviewBundle | null {
  if (MEMORY_REVIEW_CACHE[outletId]) return MEMORY_REVIEW_CACHE[outletId];
  try {
    const raw = window.sessionStorage.getItem(`wi_places_rev_${outletId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PlaceReviewBundle;
    MEMORY_REVIEW_CACHE[outletId] = parsed;
    return parsed;
  } catch {
    return null;
  }
}

function saveSessionCache(outletId: string, bundle: PlaceReviewBundle) {
  MEMORY_REVIEW_CACHE[outletId] = bundle;
  try {
    window.sessionStorage.setItem(`wi_places_rev_${outletId}`, JSON.stringify(bundle));
  } catch {
    // Ignore storage errors
  }
}

function canMakeSessionApiCall(): boolean {
  try {
    const count = Number(window.sessionStorage.getItem(SESSION_CALL_KEY) ?? '0');
    return count < MAX_CALLS_PER_BROWSER_SESSION;
  } catch {
    return (
      Object.keys(MEMORY_REVIEW_CACHE).length + Object.keys(MEMORY_ERROR_CACHE).length <
      MAX_CALLS_PER_BROWSER_SESSION
    );
  }
}

function recordSessionApiCall() {
  try {
    const count = Number(window.sessionStorage.getItem(SESSION_CALL_KEY) ?? '0');
    window.sessionStorage.setItem(SESSION_CALL_KEY, String(count + 1));
  } catch {
    // Ignore storage errors
  }
}

function getOutletReviewsFallback(outlet: OutletLocation): ReviewCardData[] {
  return STATIC_GOOGLE_REVIEWS.filter((rev) => rev.outletId === outlet.id).map((rev) => ({
    id: rev.id,
    author: rev.author,
    meta: rev.meta,
    avatarBg: rev.avatarBg,
    rating: rev.rating,
    timeAgo: rev.timeAgo,
    text: rev.text,
    outletTag: rev.outletTag,
  }));
}

interface ReviewCarouselProps {
  ariaLabel: string;
  reviews: ReviewCardData[];
  trailingActionCard?: {
    title: string;
    subtitle: string;
    href: string;
    ctaLabel: string;
  };
}

const ReviewCarousel: React.FC<ReviewCarouselProps> = ({
  ariaLabel,
  reviews,
  trailingActionCard,
}) => {
  const totalSlides = reviews.length + (trailingActionCard ? 1 : 0);
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const selectSlide = (nextIdx: number) => {
    if (totalSlides === 0) return;
    const wrapped = (nextIdx + totalSlides) % totalSlides;
    setActiveIdx(wrapped);

    const track = trackRef.current;
    if (!track) return;
    const card = track.children[wrapped] as HTMLElement | undefined;
    if (!card) return;
    const targetLeft = Math.max(
      0,
      card.offsetLeft - (track.clientWidth - card.clientWidth) / 2
    );
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <div
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') selectSlide(activeIdx + 1);
        if (e.key === 'ArrowLeft') selectSlide(activeIdx - 1);
      }}
      className="space-y-3 focus:outline-none"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8A5A3C]">
          Review {String(activeIdx + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => selectSlide(activeIdx - 1)}
            aria-label={`Previous review in ${ariaLabel}`}
            className="btn-tactile flex h-9 w-9 items-center justify-center rounded-full border border-[#EAD6BA] bg-white text-[#4E230B] shadow-xs hover:border-[#1A66FF] hover:bg-[#1A66FF] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => selectSlide(activeIdx + 1)}
            aria-label={`Next review in ${ariaLabel}`}
            className="btn-tactile flex h-9 w-9 items-center justify-center rounded-full bg-[#1A66FF] text-white shadow-xs hover:brightness-110 transition cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="tabs-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pt-2 pb-4 scroll-smooth"
      >
        {reviews.map((rev, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <article
              key={rev.id}
              onClick={() => selectSlide(idx)}
              className={`flex w-[calc(100%-0.5rem)] shrink-0 snap-center cursor-pointer flex-col justify-between rounded-2xl border bg-[#FFFDF9] p-4 sm:p-5 transition-all duration-200 sm:w-[335px] sm:snap-start lg:w-[355px] ${
                isSelected
                  ? 'border-[#1A66FF] ring-2 ring-[#1A66FF]/15 shadow-[0_10px_24px_rgba(26,102,255,0.12)]'
                  : 'border-[#EAD6BA] shadow-[0_6px_16px_rgba(78,35,11,0.05)] hover:border-[#1A66FF]/45'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.rating
                            ? 'fill-[#F59E0B] text-[#F59E0B]'
                            : 'fill-[#EAD6BA] text-[#EAD6BA]'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#8A5A3C]">
                    {rev.timeAgo}
                  </span>
                </div>

                <p className="mt-2.5 line-clamp-5 text-sm leading-relaxed text-[#4E230B]">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4E3CC] pt-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {rev.authorPhotoUri ? (
                    <img
                      src={rev.authorPhotoUri}
                      alt={rev.author}
                      className="h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover"
                    />
                  ) : (
                    <span
                      style={{ backgroundColor: rev.avatarBg }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
                    >
                      {rev.author.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    {rev.authorUri ? (
                      <a
                        href={rev.authorUri}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="block truncate text-xs font-bold text-[#4E230B] hover:text-[#1A66FF] hover:underline"
                      >
                        {rev.author}
                      </a>
                    ) : (
                      <span className="block truncate text-xs font-bold text-[#4E230B]">
                        {rev.author}
                      </span>
                    )}
                    <span className="block truncate text-[11px] font-medium text-[#7C5438]">
                      {rev.meta}
                    </span>
                  </div>
                </div>

                {rev.outletTag && (
                  <span className="shrink-0 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-bold text-[#1A66FF]">
                    {rev.outletTag}
                  </span>
                )}
              </div>
            </article>
          );
        })}

        {trailingActionCard && (
          <a
            href={trailingActionCard.href}
            target="_blank"
            rel="noreferrer"
            className="flex w-[calc(100%-0.5rem)] shrink-0 snap-center flex-col justify-between rounded-2xl border border-dashed border-[#1A66FF]/40 bg-gradient-to-br from-[#EFF6FF] via-[#FFFDF9] to-[#FFF4E0] p-4 sm:p-5 transition-all hover:border-[#1A66FF] hover:shadow-md sm:w-[295px] sm:snap-start"
          >
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#1A66FF] shadow-xs">
                <MapPin className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                Google Maps
              </span>
              <h4 className="mt-3 font-[Fredoka] text-lg font-bold text-[#4E230B]">
                {trailingActionCard.title}
              </h4>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#6B3A1F]">
                {trailingActionCard.subtitle}
              </p>
            </div>

            <span className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1A66FF] px-4 py-2 text-xs font-extrabold text-white shadow-xs">
              <span>{trailingActionCard.ctaLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        )}
      </div>

      {/* Dot Indicators */}
      <div className="flex items-center justify-center gap-1.5 pt-1">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => selectSlide(idx)}
            aria-label={`Go to review ${idx + 1} in ${ariaLabel}`}
            className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
              idx === activeIdx ? 'w-6 bg-[#1A66FF]' : 'w-2 bg-[#EAD6BA] hover:bg-[#1A66FF]/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const OutletLiveReviewCarousel: React.FC<{
  outlet: OutletLocation;
}> = ({ outlet }) => {
  const placesLib = useMapsLibrary('places');
  const [bundle, setBundle] = useState<PlaceReviewBundle | null>(() => getSessionCache(outlet.id));
  const [errorMsg, setErrorMsg] = useState<string | null>(() => MEMORY_ERROR_CACHE[outlet.id] ?? null);
  const [loading, setLoading] = useState<boolean>(
    () => !getSessionCache(outlet.id) && !MEMORY_ERROR_CACHE[outlet.id]
  );

  const inFlightKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const reqKey = outlet.id;
    const cached = getSessionCache(reqKey);
    if (cached) {
      setBundle(cached);
      setErrorMsg(null);
      setLoading(false);
      return;
    }
    if (MEMORY_ERROR_CACHE[reqKey]) {
      setBundle(null);
      setErrorMsg(MEMORY_ERROR_CACHE[reqKey]);
      setLoading(false);
      return;
    }
    if (!canMakeSessionApiCall()) {
      const capMsg = 'Session limit reached.';
      MEMORY_ERROR_CACHE[reqKey] = capMsg;
      setBundle(null);
      setErrorMsg(capMsg);
      setLoading(false);
      return;
    }
    if (!placesLib || inFlightKeyRef.current === reqKey) return;

    let cancelled = false;
    inFlightKeyRef.current = reqKey;
    setLoading(true);
    setErrorMsg(null);
    recordSessionApiCall();

    (async () => {
      try {
        const PlaceClass = (placesLib as unknown as {
          Place: {
            searchByText: (req: Record<string, unknown>) => Promise<{ places?: GooglePlaceResult[] }>;
          };
        }).Place;

        const { places } = await PlaceClass.searchByText({
          textQuery: outlet.googleQuery,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'rating',
            'userRatingCount',
            'reviews',
            'googleMapsURI',
          ],
          maxResultCount: 1,
          language: 'en',
          region: 'IN',
          internalUsageAttributionIds: ['gmp_git_agentskills_v1'],
        });
        const topPlace = places?.[0];

        if (!topPlace) {
          throw new Error('Place listing not found yet for this query.');
        }

        const rawReviews = topPlace.reviews ?? [];
        const parsed: PlaceReviewBundle = {
          placeName: topPlace.displayName ?? outlet.name,
          formattedAddress: topPlace.formattedAddress ?? outlet.address,
          rating: topPlace.rating ?? undefined,
          userRatingCount: topPlace.userRatingCount ?? undefined,
          googleMapsUri: topPlace.googleMapsURI ?? outlet.mapsUrl,
          reviews: rawReviews.map((rev: GooglePlaceReview) => ({
            authorName: rev.authorAttribution?.displayName ?? 'Google Reviewer',
            authorUri: rev.authorAttribution?.uri ?? undefined,
            authorPhotoUri: rev.authorAttribution?.photoURI ?? undefined,
            rating: rev.rating ?? 5,
            relativeTime: rev.relativePublishTimeDescription ?? undefined,
            text: rev.text ?? '',
          })),
        };

        saveSessionCache(reqKey, parsed);
        if (!cancelled) {
          setBundle(parsed);
          setErrorMsg(null);
          setLoading(false);
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Unable to load Google reviews right now.';
        MEMORY_ERROR_CACHE[reqKey] = msg;
        if (!cancelled) {
          setBundle(null);
          setErrorMsg(msg);
          setLoading(false);
        }
      } finally {
        if (inFlightKeyRef.current === reqKey) {
          inFlightKeyRef.current = null;
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [placesLib, outlet.id, outlet.googleQuery, outlet.name, outlet.address, outlet.mapsUrl]);

  const mapsLink =
    bundle?.googleMapsUri ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(outlet.googleQuery)}`;

  if (loading) {
    return (
      <div className="flex gap-4 overflow-hidden">
        {[1, 2, 3].map((k) => (
          <div
            key={k}
            className="h-44 w-80 shrink-0 animate-pulse rounded-2xl border border-[#EAD6BA] bg-[#FFFDF9] p-4"
          />
        ))}
      </div>
    );
  }

  const liveReviews: ReviewCardData[] =
    !errorMsg && bundle && bundle.reviews.length > 0
      ? bundle.reviews.map((rev, idx) => ({
          id: `${outlet.id}-live-${idx}`,
          author: rev.authorName,
          meta: 'Google Maps Reviewer',
          authorUri: rev.authorUri,
          authorPhotoUri: rev.authorPhotoUri,
          avatarBg: '#1A66FF',
          rating: Math.max(1, Math.min(5, Math.round(rev.rating))),
          timeAgo: rev.relativeTime ?? 'Verified Visit',
          text: rev.text || 'Rated on Google Maps.',
          outletTag: outlet.tag,
        }))
      : getOutletReviewsFallback(outlet);

  const summary = OUTLET_REVIEW_SUMMARY[outlet.id as keyof typeof OUTLET_REVIEW_SUMMARY];

  return (
    <ReviewCarousel
      ariaLabel={`${outlet.name} Google Reviews`}
      reviews={liveReviews}
      trailingActionCard={{
        title: `More ${outlet.name} Reviews`,
        subtitle: `See all ${
          bundle?.userRatingCount ?? summary?.reviewCount ?? ''
        } Google reviews, photos, and share your own visit at ${outlet.name}.`,
        href: mapsLink,
        ctaLabel: 'Open on Google Maps',
      }}
    />
  );
};

const OutletReviewCardSection: React.FC<{
  outlet: OutletLocation;
  apiKey: string;
}> = ({ outlet, apiKey }) => {
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    outlet.googleQuery
  )}`;
  const summary = OUTLET_REVIEW_SUMMARY[outlet.id as keyof typeof OUTLET_REVIEW_SUMMARY];

  return (
    <section
      aria-labelledby={`outlet-reviews-${outlet.id}`}
      className="rounded-[2rem] border border-[#EAD6BA] bg-[#FFFDF9] p-5 shadow-[0_10px_26px_rgba(78,35,11,0.05)] sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[#F4E3CC] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1A66FF]">
              <MapPin className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
              {outlet.tag}
            </span>
            {summary && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] border border-[#FDE68A] px-2.5 py-0.5 text-[11px] font-extrabold text-[#4E230B]">
                <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                {summary.rating.toFixed(1)} ({summary.reviewCount} Google Reviews)
              </span>
            )}
            <span className="text-xs font-semibold text-[#8A5A3C]">{outlet.timings}</span>
          </div>
          <h3
            id={`outlet-reviews-${outlet.id}`}
            className="mt-1.5 font-[Fredoka] text-xl font-bold text-[#4E230B] sm:text-2xl"
          >
            {outlet.name}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-[#7C5438]">{outlet.address}</p>
        </div>

        <a
          href={mapsSearchUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-tactile inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-[#FFF8EE] px-4 py-2 text-xs font-extrabold text-[#1A66FF] hover:border-[#1A66FF] hover:bg-[#1A66FF] hover:text-white transition-colors"
        >
          <span>View All on Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {apiKey ? (
        <OutletLiveReviewCarousel outlet={outlet} />
      ) : (
        <ReviewCarousel
          ariaLabel={`${outlet.name} Google Reviews`}
          reviews={getOutletReviewsFallback(outlet)}
          trailingActionCard={{
            title: `Rate ${outlet.name}`,
            subtitle: `Read all ${
              summary?.reviewCount ?? ''
            } Google reviews for ${outlet.name} or share your Waffle Island experience.`,
            href: mapsSearchUrl,
            ctaLabel: 'Open on Google Maps',
          }}
        />
      )}
    </section>
  );
};

export const GoogleReviewsSection: React.FC = () => {
  const [selectedOutletFilter, setSelectedOutletFilter] = useState<string>('all');
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';

  const visibleOutlets =
    selectedOutletFilter === 'all'
      ? OUTLETS
      : OUTLETS.filter((outlet) => outlet.id === selectedOutletFilter);

  const outletBlocks = (
    <div className="space-y-6">
      {visibleOutlets.map((outlet) => (
        <OutletReviewCardSection key={outlet.id} outlet={outlet} apiKey={apiKey} />
      ))}
    </div>
  );

  return (
    <div className="mt-8">
      <section aria-labelledby="outlet-reviews-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
              Branch-Wise Verified Reviews
            </span>
            <h2
              id="outlet-reviews-heading"
              className="font-[Fredoka] text-2xl font-bold text-[#4E230B] sm:text-3xl"
            >
              Google Reviews by Outlet
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedOutletFilter('all')}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                selectedOutletFilter === 'all'
                  ? 'bg-[#1A66FF] text-white shadow-sm'
                  : 'border border-[#EAD6BA] bg-[#FFFDF9] text-[#6B3A1F] hover:border-[#1A66FF]/50'
              }`}
            >
              All 4 Outlets
            </button>
            {OUTLETS.map((outlet) => {
              const active = selectedOutletFilter === outlet.id;
              return (
                <button
                  key={outlet.id}
                  type="button"
                  onClick={() => setSelectedOutletFilter(outlet.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#1A66FF] text-white shadow-sm'
                      : 'border border-[#EAD6BA] bg-[#FFFDF9] text-[#6B3A1F] hover:border-[#1A66FF]/50 hover:text-[#4E230B]'
                  }`}
                >
                  {outlet.name.replace(' Outlet', '')}
                </button>
              );
            })}
          </div>
        </div>

        {apiKey ? (
          <APIProvider apiKey={apiKey} version="weekly">
            {outletBlocks}
          </APIProvider>
        ) : (
          outletBlocks
        )}
      </section>
    </div>
  );
};
