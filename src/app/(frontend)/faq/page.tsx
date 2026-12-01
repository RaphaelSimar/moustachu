// app/faq/page.tsx
import { FaqAccordion } from "@/components/faq-accordion";
import { SectionTitle } from "@/components/section-title";
import { sanityFetch } from "@/sanity/lib/live";
import { FAQ_ALL_QUERY } from "@/sanity/lib/queries";
import { IconHelpCircleFilled } from "@tabler/icons-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ – La Foire Aux Quenottes | Moustachu",
  description:
    "Toutes les réponses à vos questions sur l'association Moustachu, l'adoption et les familles d'accueil.",
};

export default async function FaqPage() {
  const { data: faqs } = await sanityFetch({ query: FAQ_ALL_QUERY });

  return (
    <main className="w-full bg-white p-5 pt-12 md:p-28">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 md:gap-12">
        <SectionTitle
          color="text-primary-500"
          icon={
            <IconHelpCircleFilled
              className="shrink-0 text-primary-500"
              size={48}
            />
          }
        >
          La Foire Aux Quenottes
        </SectionTitle>

        {faqs?.length ? (
          <FaqAccordion items={faqs} />
        ) : (
          <p className="text-slate-600">Aucune question pour le moment.</p>
        )}
      </div>
    </main>
  );
}
