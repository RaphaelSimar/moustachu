import { sanityFetch } from "@/sanity/lib/live";
import { ANIMALS_TO_ADOPT_QUERY } from "@/sanity/lib/queries";
import { IconHomeSearch, IconPawFilled } from "@tabler/icons-react";
import Link from "next/link";
import { AnimalCard } from "../animal-card";
import { SectionTitle } from "../section-title";

export async function MoustachusToAdoptPanel() {
  const { data: animals } = await sanityFetch({
    query: ANIMALS_TO_ADOPT_QUERY,
  });

  return (
    <section className="relative z-40 flex p-5 md:p-28 pt-12 gap-12 bg-primary-50 w-full">
      <div className="flex flex-col gap-6 w-full">
        <SectionTitle
          color="text-primary-500"
          icon={
            <IconHomeSearch className="shrink-0 text-primary-500" size={48} />
          }
        >
          Nos Moustachus à l'adoption
        </SectionTitle>
        <section className="flex p-8 pt-8 flex-wrap lg:justify-between gap-15 justify-center lg-gap-0">
          {animals.map((animal) => (
            <AnimalCard key={animal._id} {...animal} />
          ))}
        </section>
        <section className="flex items-center justify-center lg:pt-10 text-lg text-slate-600">
          <div className="group relative">
            <IconPawFilled className="absolute -top-6 left-1/2 z-10 size-10 -translate-x-1/2 text-orange-500 transition-transform duration-300 ease-out group-hover:scale-125" />

            <Link
              href="/animaux"
              className="inline-flex w-fit items-center justify-center rounded-sm bg-primary-500 px-6 py-4 text-xl font-semibold text-white shadow-md transition-colors duration-300 hover:bg-primary-600"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-y-1">
                Voir tous les Moustachus
              </span>
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
