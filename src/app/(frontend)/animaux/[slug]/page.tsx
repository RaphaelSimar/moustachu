// app/animaux/[slug]/page.tsx
import type { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { notFound } from "next/navigation";

import { Animal } from "@/components/animal";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { ANIMAL_QUERY } from "@/sanity/lib/queries";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data: animal } = await sanityFetch({
    query: ANIMAL_QUERY,
    params: await params,
    stega: false,
  });

  if (!animal) return {};

  const name = stegaClean(animal.name);
  const species = stegaClean(animal.species);

  const title = `${name}${species ? `, ${species.toLowerCase()}` : ""} à adopter`;
  const description =
    stegaClean(animal.animalMessage)?.slice(0, 160) ||
    `Découvrez ${name}, un Moustachu de l'association Moustachu à Lyon.`;

  const image = animal.coverImage
    ? urlFor(animal.coverImage).width(1200).height(630).url()
    : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      ...(image && { images: [{ url: image, width: 1200, height: 630 }] }),
    },
  };
}

export default async function Page({ params }: Props) {
  const { data: animal } = await sanityFetch({
    query: ANIMAL_QUERY,
    params: await params,
  });

  if (!animal) {
    notFound();
  }

  return (
    <main className="w-full p-5 pt-8 md:p-28 md:pt-16">
      <Animal {...animal} />
    </main>
  );
}