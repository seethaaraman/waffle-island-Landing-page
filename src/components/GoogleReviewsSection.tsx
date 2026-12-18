import React, { useEffect, useRef, useState } from 'react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Star } from 'lucide-react';
import {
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

const StaticReviewsAndOutletButtons: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Real Google Reviews Grid (5 customer reviews from Waffle Island Google Maps) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {STATIC_GOOGLE_REVIEWS.map((rev) => (
          <article
            key={rev.id}
            className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#FFC700] bg-white p-5 shadow-xs"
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
                          ? 'fill-[#FFC700] text-[#FFC700]'
                          : 'fill-slate-200 text-slate-200'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-slate-400">
                  {rev.timeAgo}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#0B1B3B]">
                &ldquo;{rev.text}&rdquo;
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  style={{ backgroundColor: rev.avatarBg }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
                >
                  {rev.author.slice(0, 1).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-xs font-bold text-[#0B1B3B]">
                    {rev.author}
                  </span>
                  <span className="block truncate text-[11px] font-medium text-slate-500">
                    {rev.meta}
                  </span>
                </div>
              </div>

              {rev.outletTag && (
                <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-[#1A66FF]">
                  {rev.outletTag}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Redirect Buttons to Google Reviews Section for Each of the 4 Outlets */}
      <div className="rounded-3xl border-2 border-[#0B1B3B] bg-white p-5 shadow-[0_4px_0_#0B1B3B]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
              Read All &amp; Leave a Review
            </span>
            <h3 className="font-[Fredoka] text-lg font-bold text-[#0B1B3B]">
              Open Google Reviews by Outlet
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Opens directly on Google Maps
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OUTLETS.map((outlet) => (
            <a
              key={outlet.id}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                outlet.googleQuery
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile flex flex-col justify-between rounded-2xl border-2 border-[#0B1B3B]/15 bg-gradient-to-b from-[#FFFDF5] to-[#FFF5CF] p-3.5 hover:border-[#1A66FF] hover:shadow-sm transition"
            >
              <div>
                <div className="flex items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#1A66FF]">
                    <MapPin className="h-3 w-3 text-[#FF3B5C]" aria-hidden="true" />
                    {outlet.tag}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#0B1B3B]/60" aria-hidden="true" />
                </div>
                <p className="mt-1 font-[Fredoka] text-sm font-bold text-[#0B1B3B]">
                  {outlet.name}
                </p>
              </div>

              <span className="mt-3 inline-flex items-center justify-center rounded-xl border-2 border-[#0B1B3B] bg-[#FFC700] px-3 py-1.5 text-xs font-extrabold text-[#0B1B3B] shadow-[0_2px_0_#0B1B3B]">
                View Google Reviews →
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

const LiveReviewsLoader: React.FC<{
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

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[1, 2, 3].map((k) => (
          <div
            key={k}
            className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-slate-50 p-4"
          />
        ))}
      </div>
    );
  }

  if (errorMsg || !bundle) {
    return <StaticReviewsAndOutletButtons />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
        <div>
          <p className="font-[Fredoka] text-lg font-bold text-[#0B1B3B]">{bundle.placeName}</p>
          <p className="text-xs text-slate-500">{bundle.formattedAddress}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {typeof bundle.rating === 'number' && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC700]/20 px-3 py-1 text-xs font-extrabold text-[#0B1B3B]">
              <Star className="h-3.5 w-3.5 fill-[#FFC700] text-[#FFC700]" aria-hidden="true" />
              <span>{bundle.rating.toFixed(1)} Google Rating</span>
              {typeof bundle.userRatingCount === 'number' && (
                <span className="text-slate-600">
                  ({bundle.userRatingCount.toLocaleString()} reviews)
                </span>
              )}
            </div>
          )}
          <a
            href={bundle.googleMapsUri}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#1A66FF] hover:underline"
          >
            View on Google Maps <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {bundle.reviews.length === 0 ? (
        <StaticReviewsAndOutletButtons />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {bundle.reviews.slice(0, 3).map((rev, idx) => (
            <article
              key={`${rev.authorName}-${idx}`}
              className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#FFC700] bg-white p-4 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#FFC700]">
                    {Array.from({ length: Math.max(1, Math.min(5, Math.round(rev.rating))) }).map(
                      (_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#FFC700]" aria-hidden="true" />
                      )
                    )}
                  </div>
                  {rev.relativeTime && (
                    <span className="text-[11px] font-medium text-slate-400">
                      {rev.relativeTime}
                    </span>
                  )}
                </div>
                <p className="mt-2 line-clamp-5 text-sm font-medium leading-relaxed text-[#0B1B3B]">
                  {rev.text ? `"${rev.text}"` : 'Rated on Google Maps.'}
                </p>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  {rev.authorPhotoUri ? (
                    <img
                      src={rev.authorPhotoUri}
                      alt={rev.authorName}
                      className="h-8 w-8 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A66FF] text-xs font-bold text-white">
                      {rev.authorName.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    {rev.authorUri ? (
                      <a
                        href={rev.authorUri}
                        target="_blank"
                        rel="noreferrer"
                        className="block truncate text-xs font-bold text-[#0B1B3B] hover:text-[#1A66FF] hover:underline"
                      >
                        {rev.authorName}
                      </a>
                    ) : (
                      <span className="block truncate text-xs font-bold text-[#0B1B3B]">
                        {rev.authorName}
                      </span>
                    )}
                    <span className="block text-[10px] font-semibold text-slate-400">
                      Google Maps Reviewer
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="text-right text-[11px] font-semibold text-slate-400">
        Reviews powered by Google Maps Platform
      </p>
    </div>
  );
};

export const GoogleReviewsSection: React.FC = () => {
  const [selectedOutletId, setSelectedOutletId] = useState<string>(OUTLETS[0].id);
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';
  const selectedOutlet = OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];

  return (
    <section aria-labelledby="guest-wall-heading" className="mt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
            Verified Customer Feedback
          </span>
          <h2 id="guest-wall-heading" className="font-[Fredoka] text-2xl font-bold text-[#0B1B3B]">
            Real Google Reviews
          </h2>
        </div>

        {apiKey && (
          <div className="flex flex-wrap items-center gap-2">
            {OUTLETS.map((outlet) => {
              const active = outlet.id === selectedOutletId;
              return (
                <button
                  key={outlet.id}
                  type="button"
                  onClick={() => setSelectedOutletId(outlet.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-2 border-[#0B1B3B] bg-[#FFC700] text-[#0B1B3B] shadow-[0_2px_0_#0B1B3B]'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-[#1A66FF]/50 hover:text-[#0B1B3B]'
                  }`}
                >
                  {outlet.name.replace(' Outlet', '')}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {apiKey ? (
        <APIProvider apiKey={apiKey} version="weekly">
          <LiveReviewsLoader outlet={selectedOutlet} />
        </APIProvider>
      ) : (
        <StaticReviewsAndOutletButtons />
      )}
    </section>
  );
};
