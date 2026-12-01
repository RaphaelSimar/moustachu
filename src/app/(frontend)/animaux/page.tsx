// app/animaux/page.tsx
import { AnimalsExplorer } from "@/components/animals-explorer";
import { SectionTitle } from "@/components/section-title";
import { sanityFetch } from "@/sanity/lib/live";
import { ANIMALS_QUERY } from "@/sanity/lib/queries";
import type { ANIMALS_QUERY_RESULT } from "@/sanity/types";
import { IconPawFilled } from "@tabler/icons-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Moustachus à adopter | Moustachu",
  description:
    "Découvrez les lapins, rongeurs et autres NACs de l'association Moustachu, à Lyon : animaux à l'adoption, réservés ou en famille d'accueil.",
  openGraph: {
    title: "Nos Moustachus | Moustachu",
    description:
      "Découvrez les animaux de l'association Moustachu et trouvez votre futur compagnon.",
    type: "website",
  },
};

export default async function Page() {
  const { data: animals } = await sanityFetch({ query: ANIMALS_QUERY });

  return (
    <main className="w-full p-5 pt-12 md:p-28">
      <div className="flex flex-col gap-8 md:gap-12">
        <SectionTitle
          color="text-primary-500"
          icon={
            <IconPawFilled className="shrink-0 text-primary-500" size={48} />
          }
        >
          Nos Moustachus
        </SectionTitle>
        <AnimalsExplorer animals={animals as unknown as ANIMALS_QUERY_RESULT} />
      </div>
    </main>
  );
}
