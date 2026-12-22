import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  hint?: string;
}

interface SelectDropdownProps {
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: (string | SelectOption)[];
  placeholder?: string;
  icon?: React.ReactNode;
}

export const SelectDropdown: React.FC<SelectDropdownProps> = ({
  label,
  required = false,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  icon,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerId = useId();
  const listboxId = useId();

  const normalized: SelectOption[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );
  const selected = normalized.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={triggerId}
        className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]"
      >
        {label}
        {required && <span className="ml-0.5 text-[#1A66FF]">*</span>}
      </label>

      <button
        id={triggerId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left text-sm font-semibold transition-all cursor-pointer ${
          open
            ? 'border-[#1A66FF] bg-white ring-4 ring-[#1A66FF]/12 shadow-sm'
            : 'border-[#EAD6BA] bg-[#FFF8EE] hover:border-[#1A66FF]/50 hover:bg-white'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {icon && <span className="shrink-0 text-[#1A66FF]">{icon}</span>}
          <span
            className={`truncate ${
              selected ? 'text-[#4E230B]' : 'text-[#9C765A] font-medium'
            }`}
          >
            {selected ? selected.label : placeholder}
          </span>
        </span>

        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
            open ? 'rotate-180 bg-[#EFF6FF] text-[#1A66FF]' : 'text-[#7C5438]'
          }`}
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={triggerId}
          className="absolute left-0 right-0 z-40 mt-2 max-h-96 overflow-y-auto rounded-2xl border border-[#EAD6BA] bg-[#FFFDF9] p-1.5 shadow-[0_18px_40px_rgba(78,35,11,0.14)]"
        >
          {normalized.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A66FF] text-white'
                      : 'text-[#4E230B] hover:bg-[#EFF6FF] hover:text-[#1A66FF]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block truncate">{opt.label}</span>
                    {opt.hint && (
                      <span
                        className={`block text-[11px] font-medium ${
                          isSelected ? 'text-white/80' : 'text-[#8A5A3C]'
                        }`}
                      >
                        {opt.hint}
                      </span>
                    )}
                  </div>
                  {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

interface CustomCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  checked,
  onChange,
  label,
}) => {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="flex items-start gap-3 rounded-2xl border border-[#EAD6BA]/75 bg-[#FFF8EE]/70 px-3.5 py-2.5 text-xs font-medium text-[#6B3A1F] hover:border-[#1A66FF]/45 transition-colors cursor-pointer select-none"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
          checked
            ? 'border-[#1A66FF] bg-[#1A66FF] text-white shadow-xs'
            : 'border-[#D7B991] bg-white'
        }`}
      >
        {checked && <Check className="h-3 w-3 stroke-[3]" />}
      </span>
      <span className="leading-relaxed">{label}</span>
    </label>
  );
};
