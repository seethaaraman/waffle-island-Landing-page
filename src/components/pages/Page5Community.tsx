import React, { useState } from 'react';
import { Camera, Flame, Heart, Megaphone, MessageCircle, Trophy } from 'lucide-react';
import { GoogleReviewsSection } from '../GoogleReviewsSection';
import type { PageId } from '../SiteHeader';
import { INSTAGRAM_POSTS } from '../../data/waffleData';

interface Page5CommunityProps {
  onNavigate: (page: PageId) => void;
}

const FAN_LEADERBOARD = [
  { rank: '01', name: 'Double Delight (Waffle & Mini Pancakes)', tag: 'Counter #1' },
  { rank: '02', name: 'Wow Nutella Signature Waffle', tag: 'Signature Pick' },
  { rank: '03', name: 'Belgian Chocolate Thickshake', tag: 'Top Beverage' },
];

const POLL_STORAGE_KEY = 'wi_dessert_poll_v1';

interface StoredPollState {
  waffleVotes: number;
  pancakeVotes: number;
  userVote: 'waffle' | 'pancake' | null;
}

function readStoredPoll(): StoredPollState {
  try {
    const raw = window.localStorage.getItem(POLL_STORAGE_KEY);
    if (!raw) return { waffleVotes: 0, pancakeVotes: 0, userVote: null };
    const parsed = JSON.parse(raw) as Partial<StoredPollState>;
    return {
      waffleVotes: typeof parsed.waffleVotes === 'number' ? parsed.waffleVotes : 0,
      pancakeVotes: typeof parsed.pancakeVotes === 'number' ? parsed.pancakeVotes : 0,
      userVote: parsed.userVote === 'waffle' || parsed.userVote === 'pancake' ? parsed.userVote : null,
    };
  } catch {
    return { waffleVotes: 0, pancakeVotes: 0, userVote: null };
  }
}

export const Page5Community: React.FC<Page5CommunityProps> = ({ onNavigate }) => {
  const [initialPoll] = useState<StoredPollState>(() => readStoredPoll());
  const [waffleVotes, setWaffleVotes] = useState(initialPoll.waffleVotes);
  const [pancakeVotes, setPancakeVotes] = useState(initialPoll.pancakeVotes);
  const [userVote, setUserVote] = useState<'waffle' | 'pancake' | null>(initialPoll.userVote);
  const [likedPosts, setLikedPosts] = useState<string[]>(['ig1', 'ig2']);

  const totalVotes = waffleVotes + pancakeVotes;
  const wafflePct = totalVotes > 0 ? Math.round((waffleVotes / totalVotes) * 100) : 50;
  const pancakePct = totalVotes > 0 ? 100 - wafflePct : 50;

  const castVote = (team: 'waffle' | 'pancake') => {
    if (userVote !== null) return;
    const nextWaffle = team === 'waffle' ? waffleVotes + 1 : waffleVotes;
    const nextPancake = team === 'pancake' ? pancakeVotes + 1 : pancakeVotes;
    setWaffleVotes(nextWaffle);
    setPancakeVotes(nextPancake);
    setUserVote(team);
    try {
      window.localStorage.setItem(
        POLL_STORAGE_KEY,
        JSON.stringify({
          waffleVotes: nextWaffle,
          pancakeVotes: nextPancake,
          userVote: team,
        })
      );
    } catch {
      // Ignore storage errors in privacy mode
    }
  };

  const toggleLike = (id: string) => {
    setLikedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1480px] px-5 pt-7 pb-8 sm:px-8 lg:px-12">
      {/* Compact Header */}
      <header className="text-center max-w-2xl mx-auto">
        <div className="in-fade inline-flex items-center gap-2 rounded-full border-2 border-[#0B1B3B] bg-white px-3.5 py-1 text-xs font-bold text-[#FF3B5C] shadow-[0_2px_0_#0B1B3B]">
          <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
          ISLAND COMMUNITY • REVIEWS &amp; HIGHLIGHTS
        </div>

        <h1 className="in-blur mt-3 font-[Fredoka] text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.04] font-bold tracking-tight text-[#0B1B3B]">
          ISLAND MOMENTS &amp;{' '}
          <span className="text-[#1A66FF]">COMMUNITY</span>
        </h1>

        <p className="in-fade mt-2 text-sm font-semibold text-[#0B1B3B]/80 sm:text-base">
          Vote for your favorite dessert style, read real Google reviews from our Puducherry counters, and browse @waffleislandpdy highlights.
        </p>
      </header>

      {/* Editorial Split Band (No Outer Card Boxes or Nested Pills) */}
      <div className="mt-10 grid grid-cols-1 gap-10 border-y border-slate-200/90 py-8 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-slate-200/90">
        {/* Left: Open Head-to-Head Dessert Poll */}
        <section
          aria-labelledby="showdown-heading"
          className="lg:col-span-7 flex flex-col justify-between lg:pr-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Trophy className="h-5 w-5 text-[#FFC700]" aria-hidden="true" />
              <h2 id="showdown-heading" className="font-[Fredoka] text-xl font-bold text-[#0B1B3B] sm:text-2xl">
                Waffle vs Mini Pancakes
              </h2>
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1A66FF]">
              {userVote
                ? `${totalVotes} ${totalVotes === 1 ? 'vote' : 'votes'} • Locked`
                : totalVotes > 0
                  ? `${totalVotes} ${totalVotes === 1 ? 'vote' : 'votes'} • 1 vote per visitor`
                  : 'Live Poll • 1 vote per visitor'}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-11">
            {/* Team Waffle */}
            <div className="sm:col-span-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/cutout-hero.png"
                  alt="Team Waffle"
                  className="h-16 w-16 object-contain"
                />
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                    Team Waffle
                  </span>
                  <span className="font-[Fredoka] text-3xl font-extrabold text-[#1A66FF] tabular-nums">
                    {totalVotes > 0 ? `${wafflePct}%` : '—'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={userVote !== null}
                onClick={() => castVote('waffle')}
                aria-pressed={userVote === 'waffle'}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  userVote === 'waffle'
                    ? 'bg-[#0B1B3B] text-[#FFC700] cursor-default'
                    : userVote !== null
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'btn-tactile bg-[#1A66FF] text-white cursor-pointer shadow-xs'
                }`}
              >
                {userVote === 'waffle' ? 'Voted ✓' : userVote !== null ? 'Locked' : 'Vote'}
              </button>
            </div>

            <div className="sm:col-span-1 flex justify-center">
              <span className="font-mono text-xs font-bold tracking-widest text-slate-400">
                VS
              </span>
            </div>

            {/* Team Mini Pancake */}
            <div className="sm:col-span-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/cutout-snow.png"
                  alt="Team Mini Pancake"
                  className="h-16 w-16 object-contain"
                />
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                    Mini Pancake
                  </span>
                  <span className="font-[Fredoka] text-3xl font-extrabold text-[#D97706] tabular-nums">
                    {totalVotes > 0 ? `${pancakePct}%` : '—'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={userVote !== null}
                onClick={() => castVote('pancake')}
                aria-pressed={userVote === 'pancake'}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  userVote === 'pancake'
                    ? 'bg-[#0B1B3B] text-[#FFC700] cursor-default'
                    : userVote !== null
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'btn-tactile bg-[#FFC700] text-[#0B1B3B] cursor-pointer shadow-xs'
                }`}
              >
                {userVote === 'pancake' ? 'Voted ✓' : userVote !== null ? 'Locked' : 'Vote'}
              </button>
            </div>
          </div>

          <div className="mt-6">
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 flex">
              <div className="h-full bg-[#1A66FF] transition-all duration-500" style={{ width: `${wafflePct}%` }} />
              <div className="h-full bg-[#FFC700] transition-all duration-500" style={{ width: `${pancakePct}%` }} />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] font-bold text-slate-400">
              <span>TEAM WAFFLE ({totalVotes > 0 ? `${wafflePct}%` : '0'})</span>
              <span>TEAM MINI PANCAKE ({totalVotes > 0 ? `${pancakePct}%` : '0'})</span>
            </div>
          </div>
        </section>

        {/* Right: Editorial Numbered Top Cravings List (Hairline Dividers Only) */}
        <aside className="lg:col-span-5 flex flex-col justify-between lg:pl-12">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1A66FF]">
                <Flame className="h-3.5 w-3.5 text-[#FF3B5C]" aria-hidden="true" />
                This Week&apos;s Top Cravings
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Puducherry Picks
              </span>
            </div>

            <ul className="mt-4 divide-y divide-slate-200/80">
              {FAN_LEADERBOARD.map((entry) => (
                <li
                  key={entry.rank}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs font-bold text-slate-400 shrink-0">
                      {entry.rank}
                    </span>
                    <span className="font-[Fredoka] text-base font-bold text-[#0B1B3B] truncate">
                      {entry.name}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#1A66FF]">
                    {entry.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 pt-2">
            <span className="text-xs font-medium text-slate-500">
              Want to craft your own contender?
            </span>
            <button
              type="button"
              onClick={() => onNavigate('craft')}
              className="shrink-0 text-xs font-extrabold text-[#1A66FF] hover:underline cursor-pointer"
            >
              Craft Waffle →
            </button>
          </div>
        </aside>
      </div>

      {/* Real Google Reviews */}
      <GoogleReviewsSection />

      {/* Instagram Highlights @waffleislandpdy */}
      <section aria-labelledby="insta-heading" className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF3B5C]">
              @waffleislandpdy
            </span>
            <h2 id="insta-heading" className="font-[Fredoka] text-2xl font-bold text-[#0B1B3B]">
              Instagram Highlights &amp; Festivals
            </h2>
          </div>
          <a
            href="https://instagram.com/waffleislandpdy"
            target="_blank"
            rel="noreferrer"
            className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF] px-4 py-2 text-xs font-bold text-white border-2 border-[#0B1B3B] shadow-[0_2px_0_#0B1B3B]"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            Follow @waffleislandpdy
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_POSTS.map((post) => {
            const isLiked = likedPosts.includes(post.id);
            return (
              <article
                key={post.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs hover:border-[#1A66FF]/50 transition-colors"
              >
                <div>
                  <div
                    className={`relative flex h-28 flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${post.bg} p-1.5`}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-20 w-24 object-contain mix-blend-multiply"
                    />
                    <span className="absolute top-1.5 left-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-bold text-[#0B1B3B]">
                      {post.tag}
                    </span>
                  </div>
                  <h3 className="mt-2 font-[Fredoka] text-xs font-bold text-[#0B1B3B]">
                    {post.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500 line-clamp-2">
                    {post.caption}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-1.5 text-[11px] text-slate-500">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    aria-label={`Like ${post.title}`}
                    aria-pressed={isLiked}
                    className="inline-flex items-center gap-1 cursor-pointer hover:text-[#FF3B5C]"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${isLiked ? 'fill-[#FF3B5C] text-[#FF3B5C]' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="font-semibold">{isLiked ? '128' : '127'}</span>
                  </button>
                  <MessageCircle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-xs font-bold text-[#1A66FF] hover:underline cursor-pointer sm:text-sm"
          >
            ← Back to Waffle Island Home
          </button>
        </div>
      </section>
    </div>
  );
};
