// components/panels/faq-panel.tsx
import { sanityFetch } from "@/sanity/lib/live";
import { FAQ_LANDING_QUERY } from "@/sanity/lib/queries";
import { IconHelpCircleFilled } from "@tabler/icons-react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import faqRabbit from "@/assets/faq/faq-rabbit.png";
import { FaqAccordion } from "../faq-accordion";
import { SectionTitle } from "../section-title";

export async function FaqPanel() {
  const { data: faqs } = await sanityFetch({ query: FAQ_LANDING_QUERY });

  if (!faqs?.length) return null;

  return (
    <section className="w-full bg-white p-5 pt-12 md:p-28">
      <div className="flex flex-col gap-8 md:gap-12">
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

        <div className="grid grid-cols-1 items-center lg:gap-12 lg:grid-cols-2 lg:gap-20">
          <FaqAccordion items={faqs} />

          <div className="flex flex-col items-center gap-10">
            <Image src={faqRabbit} alt="" className="h-auto w-full max-w-md" />

            <Link
              href="/faq"
              className="group inline-flex items-center gap-3 rounded-sm bg-primary-500 px-8 py-4 text-xl font-semibold text-white shadow-md transition-[gap,background-color] duration-300 ease-out hover:gap-5 hover:bg-primary-600"
            >
              <ArrowRight className="h-5 w-5" />
              Toute la FAQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
