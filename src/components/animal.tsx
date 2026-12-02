"use client";

import { Info } from "lucide-react";
import { stegaClean } from "next-sanity";
import Image from "next/image";
import type { ReactNode } from "react";

import { ANIMAL_STATUSES, type AnimalStatus } from "@/lib/animal-status";
import { urlFor } from "@/sanity/lib/image";
import type { ANIMAL_QUERY_RESULT } from "@/sanity/types";

type AnimalProps = Omit<
  NonNullable<ANIMAL_QUERY_RESULT>,
  "species" | "sex" | "status"
> & {
  species: string | null;
  sex: string | null;
  status: string | null;
};

function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-semibold md:text-base ${className}`}
    >
      {children}
    </span>
  );
}

function Card({
  title,
  children,
  className = "bg-primary-50",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-3xl p-6 md:p-8 ${className}`}>
      <h2 className="text-2xl font-bold text-primary-500 md:text-3xl">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-primary-700 md:text-lg">
        {children}
      </div>
    </section>
  );
}

function InfoItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col rounded-2xl bg-white p-4 shadow-sm">
      <dt className="text-sm font-semibold text-slate-500">{label}</dt>
      <dd className="mt-1 text-lg font-semibold text-primary-700">{value}</dd>
    </div>
  );
}

export function Animal(props: AnimalProps) {
  const {
    name,
    species,
    breed,
    sex,
    age,
    status,
    statusDetails,
    coverImage,
    gallery,
    animalMessage,
    story,
    personality,
    health,
    heavyCareNeeded,
    sociability,
    vaccinated,
    sterilized,
    currentFood,
    currentHabitat,
    associationTime,
    adoptionFees,
    quantity,
  } = props;

  const statusKey = stegaClean(status) as AnimalStatus | null;
  const statusConfig = statusKey ? ANIMAL_STATUSES[statusKey] : undefined;
  const statusInfo = stegaClean(statusDetails)?.trim() || statusConfig?.info;

  // Les frais n'ont de sens que pour un animal à l'adoption
  const hasFees =
    adoptionFees !== null &&
    adoptionFees !== undefined &&
    statusKey === "adoption";

  const hasLifeInfo = currentHabitat || currentFood || associationTime;

  return (
    <article className="flex flex-col gap-10 md:gap-14">
      {/* En-tête */}
      <header className="grid items-center gap-6 md:gap-10 lg:grid-cols-2">
        {coverImage && (
          <Image
            src={urlFor(coverImage).width(1000).height(1000).url()}
            width={1000}
            height={1000}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={name || ""}
            priority
            className="aspect-square w-full rounded-3xl object-cover shadow-xl"
          />
        )}

        <div className="flex flex-col gap-5">
          <div>
            {species && (
              <p className="text-lg font-semibold uppercase tracking-wide text-slate-500">
                {species}
              </p>
            )}
            <h1 className="text-4xl font-bold text-primary-500 md:text-5xl lg:text-6xl">
              {name}
            </h1>
          </div>

          {/* État */}
          {statusConfig && (
            <div className="flex flex-col gap-2">
              <span
                className={`inline-flex w-fit items-center rounded-full px-4 py-1.5 text-sm font-bold text-white md:text-base ${statusConfig.ribbon}`}
              >
                {statusConfig.label}
              </span>

              {statusInfo && (
                <p className="flex items-start gap-2 text-base leading-snug text-slate-600 md:text-lg">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" />
                  <span className="whitespace-pre-line">{statusInfo}</span>
                </p>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {sex && (
              <Badge className="bg-slate-100 text-primary-700">{sex}</Badge>
            )}
            {age && (
              <Badge className="bg-slate-100 text-primary-700">{age}</Badge>
            )}
            {breed && (
              <Badge className="bg-slate-100 text-primary-700">{breed}</Badge>
            )}
            {quantity && quantity > 1 && (
              <Badge className="bg-slate-100 text-primary-700">
                Groupe de {quantity} animaux
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {sterilized && (
              <Badge className="bg-green-100 text-green-800">Stérilisé</Badge>
            )}
            {vaccinated && (
              <Badge className="bg-blue-100 text-blue-800">Vacciné</Badge>
            )}
            {heavyCareNeeded && (
              <Badge className="bg-orange-100 text-orange-800">
                Soins lourds à prévoir
              </Badge>
            )}
          </div>

          {typeof sociability === "number" && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-base font-semibold text-primary-700 md:text-lg">
                Sociabilité
              </span>
              <div
                className="flex gap-1.5"
                role="img"
                aria-label={`Sociabilité : ${sociability} sur 5`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-4 w-4 rounded-full md:h-5 md:w-5 ${
                      i < sociability ? "bg-primary-500" : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {hasFees && (
            <div className="rounded-2xl bg-pink-100 p-4 md:p-5">
              <p className="text-sm font-semibold text-primary-700">
                Frais d'adoption
              </p>
              <p className="text-3xl font-bold text-primary-700">
                {adoptionFees === 0 ? "Gratuit" : `${adoptionFees} €`}
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Message de l'animal */}
      {animalMessage && (
        <section className="rounded-3xl bg-cyan-100 p-6 md:p-10">
          <h2 className="text-2xl font-bold text-primary-700 md:text-3xl">
            Le mot de {name}
          </h2>
          <p className="mt-3 whitespace-pre-line text-lg italic leading-relaxed text-primary-700 md:text-xl">
            {animalMessage}
          </p>
        </section>
      )}

      {/* Histoire et caractère */}
      {(story || personality) && (
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {story && (
            <Card title="Son histoire">
              <p className="whitespace-pre-line">{story}</p>
            </Card>
          )}
          {personality && (
            <Card title="Son caractère">
              <p className="whitespace-pre-line">{personality}</p>
            </Card>
          )}
        </div>
      )}

      {/* Santé et quotidien */}
      {(health || hasLifeInfo) && (
        <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
          {health && (
            <Card title="Santé">
              <p className="whitespace-pre-line">{health}</p>
            </Card>
          )}

          {hasLifeInfo && (
            <section className="rounded-3xl bg-primary-50 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-primary-500 md:text-3xl">
                Son quotidien
              </h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {associationTime && (
                  <InfoItem
                    label="Chez Moustachu depuis"
                    value={associationTime}
                  />
                )}
                {currentHabitat && (
                  <InfoItem label="Habitat actuel" value={currentHabitat} />
                )}
                {currentFood && (
                  <InfoItem label="Alimentation" value={currentFood} />
                )}
              </dl>
            </section>
          )}
        </div>
      )}

      {/* Galerie */}
      {gallery && gallery.length > 0 && (
        <section className="flex flex-col gap-4 md:gap-6">
          <h2 className="text-2xl font-bold text-primary-500 md:text-3xl">
            Photos
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {gallery.map((image, index) => (
              <Image
                key={index}
                src={urlFor(image).width(600).height(600).url()}
                width={600}
                height={600}
                sizes="(min-width: 1024px) 33vw, 50vw"
                alt={`Photo ${index + 1} de ${name}`}
                className="aspect-square w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
