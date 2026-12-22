import React, { useEffect, useRef } from 'react';
import { Check, Clock, ExternalLink, Flame, MapPin, ShoppingBag, Star, UtensilsCrossed, X } from 'lucide-react';
import { OUTLETS, type MenuItem } from '../data/waffleData';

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
      className="m-auto max-h-[92dvh] w-[min(92vw,520px)] overflow-y-auto rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-0 text-[#4E230B] shadow-2xl"
    >
      {item && (
        <div className="relative">
          <div className="relative flex w-full items-center justify-center bg-gradient-to-br from-[#FFF4E0] via-[#FFF8EE] to-[#E3F6FF] px-4 py-3.5">
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="h-44 sm:h-48 w-auto max-w-full rounded-2xl object-contain shadow-xs"
              />
            ) : (
              <div className="flex h-36 flex-col items-center justify-center gap-2 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-3xl border border-[#EAD6BA] bg-white text-[#1A66FF] shadow-sm">
                  <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-[Fredoka] text-sm font-bold text-[#4E230B]">
                  {item.subCategory}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A5A3C]">
                  Fresh In-Café Creation
                </span>
              </div>
            )}
            {item.badge && (
              <span className="absolute top-3.5 left-3.5 rounded-full bg-[#1A66FF] px-3 py-1 text-xs font-bold text-white shadow-sm">
                {item.badge}
              </span>
            )}
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close flavor details"
              className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#4E230B] border border-[#EAD6BA] shadow-sm hover:bg-[#FFF3E0] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A66FF]">
                  {item.category}
                </p>
                <h1 id="flavor-modal-title" className="mt-0.5 font-[Fredoka] text-xl sm:text-2xl font-bold text-[#4E230B]">
                  {item.name}
                </h1>
              </div>
              <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#4E230B] border border-[#FDE68A]">
                <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                Made Fresh
              </div>
            </div>

            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6B3A1F]/90">
              {item.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.notes.map((note) => (
                <span
                  key={note}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-[#FFF8EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#4E230B]"
                >
                  <Check className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" />
                  {note}
                </span>
              ))}
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-2xl bg-[#FFF6E9] p-2.5 text-center border border-[#EAD6BA]/70">
              <div>
                <span className="block text-[10.5px] font-semibold text-[#8A5A3C]">Serving Style</span>
                <span className="text-xs sm:text-sm font-bold text-[#4E230B]">{item.servingStyle}</span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#8A5A3C]">
                  <Clock className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" /> Fresh Prep
                </span>
                <span className="block text-xs sm:text-sm font-bold text-[#4E230B]">{item.prepTime}</span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#8A5A3C]">
                  <Flame className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" /> Batter / Series
                </span>
                <span className="block text-xs sm:text-sm font-bold text-[#4E230B]">{item.subCategory}</span>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5 rounded-2xl bg-[#EFF6FF] p-3.5 border border-[#BFDBFE]">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs text-[#4E230B]">
                  <strong className="block font-bold text-[#1E40AF]">100% Freshly Baked In-Cafe</strong>
                  <span className="text-[#4E230B]/75">Crafted hot at our Pondicherry counters!</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    onVisitOutlets();
                  }}
                  className="btn-tactile shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF] px-3.5 py-2 text-xs font-bold text-white shadow-sm cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Visit Outlet
                </button>
              </div>

              <div className="border-t border-[#BFDBFE]/80 pt-2.5">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1A66FF]">
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Order Online by Branch</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {OUTLETS.map((outlet) => (
                    <a
                      key={outlet.id}
                      href={outlet.swiggyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between gap-1.5 rounded-xl border border-[#BFDBFE] bg-white px-3 py-1.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] hover:bg-[#1A66FF] hover:text-white transition-colors"
                    >
                      <span className="truncate">
                        {outlet.id === 'kirumampakkam'
                          ? 'MGMC (ECR)'
                          : outlet.name.replace(' Outlet', '')}
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
