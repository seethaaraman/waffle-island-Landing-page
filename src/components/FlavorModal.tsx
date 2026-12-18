import React, { useEffect, useRef } from 'react';
import { Clock, Flame, MapPin, Sparkles, Star, X } from 'lucide-react';
import type { MenuItem } from '../data/waffleData';

interface FlavorModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onVisitOutlets: () => void;
}

export const FlavorModal: React.FC<FlavorModalProps> = ({
  item,
  onClose,
  onVisitOutlets,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [item]);

  // Progressive fallback for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="flavor-modal-title"
      onClose={() => onClose()}
      className="m-auto w-[min(92vw,540px)] rounded-3xl border-2 border-[#0B1B3B] bg-white p-0 text-[#0B1B3B] shadow-2xl"
    >
      {item && (
        <div className="relative overflow-hidden">
          <div className={`relative h-56 w-full bg-gradient-to-br ${item.cardBg ?? 'from-[#FFFBEB] to-[#EFF6FF]'} p-5 flex items-center justify-center`}>
            <img
              src={item.image}
              alt={item.name}
              className="h-44 w-44 object-contain drop-shadow-[0_14px_20px_rgba(11,27,59,0.22)] rounded-2xl mix-blend-multiply"
            />
            {item.badge && (
              <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold shadow ${item.badgeColor ?? 'bg-[#0B1B3B] text-[#FFC700]'}`}>
                {item.badge}
              </span>
            )}
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close flavor details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B1B3B] border border-[#0B1B3B]/15 shadow hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1A66FF]">
                  {item.category}
                </p>
                <h1 id="flavor-modal-title" className="mt-0.5 font-[Fredoka] text-2xl font-bold text-[#0B1B3B]">
                  {item.name}
                </h1>
              </div>
              <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFC700]/20 px-2.5 py-1 text-xs font-bold text-[#0B1B3B]">
                <Star className="h-3.5 w-3.5 fill-[#FFC700] text-[#0B1B3B]" aria-hidden="true" />
                Made Fresh
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {item.notes.map((note) => (
                <span
                  key={note}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-[#0B1B3B]"
                >
                  <Sparkles className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" />
                  {note}
                </span>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-2xl bg-slate-50 p-3 text-center border border-slate-100">
              <div>
                <span className="block text-[11px] font-semibold text-slate-500">Serving Style</span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1B3B]">{item.servingStyle}</span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Clock className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" /> Fresh Prep
                </span>
                <span className="block text-xs sm:text-sm font-bold text-[#0B1B3B]">{item.prepTime}</span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Flame className="h-3 w-3 text-[#FF3B5C]" aria-hidden="true" /> Batter / Series
                </span>
                <span className="block text-xs sm:text-sm font-bold text-[#0B1B3B]">{item.subCategory}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-[#FFFBEB] px-4 py-3 border border-[#FFC700]/60">
              <div className="text-xs text-[#0B1B3B]">
                <strong className="block font-bold">100% Freshly Baked In-Cafe</strong>
                <span className="text-slate-600">No online cart — crafted hot at our Puducherry counters!</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onVisitOutlets();
                }}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#1A66FF] px-4 py-2 text-xs font-bold text-white shadow-[0_3px_0_#0B1B3B] hover:brightness-110 cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Visit Outlet
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
