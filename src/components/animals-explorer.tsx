// components/animals-explorer.tsx
"use client";

import { ANIMAL_STATUSES, STATUS_ORDER } from "@/lib/animal-status";
import type { ANIMALS_QUERY_RESULT } from "@/sanity/types";
import { Search, X } from "lucide-react";
import { stegaClean } from "next-sanity";
import { useMemo, useState } from "react";
import { AnimalCard } from "./animal-card";

type Animal = ANIMALS_QUERY_RESULT[number];

// Minuscules et sans accents, pour que "meme" trouve "Mémé"
const normalize = (value: string | null | undefined) =>
  stegaClean(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Position de l'état dans STATUS_ORDER (sans état = à la fin)
const statusRank = (status: string | null | undefined) => {
  const index = STATUS_ORDER.indexOf(
    stegaClean(status) as (typeof STATUS_ORDER)[number],
  );
  return index === -1 ? STATUS_ORDER.length : index;
};

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
        active
          ? "border-primary-500 bg-primary-500 text-white"
          : "border-slate-300 bg-white text-primary-700 hover:border-primary-500"
      }`}
    >
      {label}
    </button>
  );
}

export function AnimalsExplorer({ animals }: { animals: Animal[] }) {
  const [search, setSearch] = useState("");
  const [species, setSpecies] = useState<string | null>(null);
  const [sex, setSex] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  // Uniquement les espèces présentes dans les données
  const speciesOptions = useMemo(() => {
    const set = new Set<string>();
    for (const a of animals) {
      const s = stegaClean(a.species);
      if (s) set.add(s);
    }
    return Array.from(set).sort();
  }, [animals]);

  // Uniquement les états présents dans les données, dans l'ordre voulu
  const statusOptions = useMemo(() => {
    const present = new Set<string>();
    for (const a of animals) {
      const s = stegaClean(a.status);
      if (s) present.add(s);
    }
    return STATUS_ORDER.filter((s) => present.has(s));
  }, [animals]);

  const filtered = useMemo(() => {
    const query = normalize(search.trim());
    return animals
      .filter((a) => {
        if (query && !normalize(a.name).includes(query)) return false;
        if (species && stegaClean(a.species) !== species) return false;
        if (sex && stegaClean(a.sex) !== sex) return false;
        if (status && stegaClean(a.status) !== status) return false;
        return true;
      })
      .sort((a, b) => statusRank(a.status) - statusRank(b.status));
  }, [animals, search, species, sex, status]);

  const hasFilters = Boolean(search || species || sex || status);

  const reset = () => {
    setSearch("");
    setSpecies(null);
    setSex(null);
    setStatus(null);
  };

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      {/* Recherche + filtres */}
      <div className="flex flex-col gap-5 rounded-3xl bg-primary-50 p-5 md:p-6">
        <div className="relative w-full md:max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un Moustachu par son nom"
            aria-label="Rechercher un animal par son nom"
            className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-base text-primary-700 outline-none transition-colors focus:border-primary-500 [&::-webkit-search-cancel-button]:cursor-pointer"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-primary-700">
              État
            </span>
            <FilterChip
              label="Tous"
              active={status === null}
              onClick={() => setStatus(null)}
            />
            {statusOptions.map((s) => (
              <FilterChip
                key={s}
                label={ANIMAL_STATUSES[s].label}
                active={status === s}
                onClick={() => setStatus(status === s ? null : s)}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-primary-700">
              Espèce
            </span>
            <FilterChip
              label="Toutes"
              active={species === null}
              onClick={() => setSpecies(null)}
            />
            {speciesOptions.map((s) => (
              <FilterChip
                key={s}
                label={s}
                active={species === s}
                onClick={() => setSpecies(species === s ? null : s)}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-primary-700">
              Sexe
            </span>
            <FilterChip
              label="Tous"
              active={sex === null}
              onClick={() => setSex(null)}
            />
            {["Mâle", "Femelle"].map((s) => (
              <FilterChip
                key={s}
                label={s}
                active={sex === s}
                onClick={() => setSex(sex === s ? null : s)}
              />
            ))}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-primary-500 underline underline-offset-2 hover:text-primary-600"
            >
              <X className="h-4 w-4" />
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      {/* Résultats */}
      {filtered.length === 0 ? (
        <p className="text-lg text-slate-600">
          Aucun Moustachu ne correspond à votre recherche.
        </p>
      ) : (
        <div className="grid grid-cols-1 justify-items-center gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((animal) => (
            <AnimalCard key={animal._id} {...animal} />
          ))}
        </div>
      )}
    </div>
  );
}
