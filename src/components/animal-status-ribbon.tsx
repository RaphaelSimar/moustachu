// components/animal-status-ribbon.tsx
"use client";

import { ANIMAL_STATUSES, type AnimalStatus } from "@/lib/animal-status";
import { Info, X } from "lucide-react";
import { stegaClean } from "next-sanity";
import { useState } from "react";

type Props = {
  status: string | null | undefined;
  details?: string | null;
};

export function AnimalStatusRibbon({ status, details }: Props) {
  const [open, setOpen] = useState(false);

  const key = stegaClean(status) as AnimalStatus | null | undefined;
  const config = key ? ANIMAL_STATUSES[key] : undefined;
  if (!config) return null;

  const info = stegaClean(details)?.trim() || config.info;

  return (
    <>
      <div
        className={`pointer-events-auto absolute -right-14 top-7 flex w-52 rotate-45 items-center justify-center gap-1.5 py-1.5 text-xs font-bold text-white shadow-md ${config.ribbon}`}
      >
        <span>{config.label}</span>
        {info && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={`Plus d'informations sur l'état « ${config.label} »`}
            aria-expanded={open}
            className="cursor-pointer rounded-full transition-transform duration-200 hover:scale-125"
          >
            <Info className="h-4 w-4" strokeWidth={2.5} />
          </button>
        )}
      </div>

      {open && info && (
        <div
          role="status"
          className="pointer-events-auto absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-4 pr-10 text-sm leading-snug text-primary-700 shadow-xl backdrop-blur"
        >
          <p className="mb-1 font-bold">{config.label}</p>
          <p className="whitespace-pre-line">{info}</p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fermer"
            className="absolute right-2 top-2 cursor-pointer text-slate-400 hover:text-primary-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
