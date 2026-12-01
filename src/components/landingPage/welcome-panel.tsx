import WelcomeAnimal from "@/assets/animals/Animal-accueil.png";
import Image from "next/image";
import Link from "next/link";
import { Title } from "../title";

export function WelcomePanel() {
  return (
    <section className="relative flex min-h-[600px] overflow-visible bg-white p-6 pt-10 sm:p-10 sm:pt-12 lg:justify-start lg:gap-12 lg:p-28 lg:pt-16">
      <div className="relative z-10 flex w-full flex-col gap-6 lg:w-2/5">
        <Title bold={false}>
          Chaque Moustachu mérite une{" "}
          <span className="text-primary-500">seconde chance</span>.
        </Title>

        <p className="text-lg sm:text-xl">
          Nous sauvons, soignons et accompagnons tous les Moustachus abandonnés
          pour leur offrir une nouvelle vie et les confier à des familles
          aimantes.
        </p>

        {/* Boutons */}
        <div className="mt-2 flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:gap-12">
          <Link
            href="/animaux"
            className="inline-flex h-16 w-full max-w-[220px] items-center justify-center rounded-full bg-secondary-500 px-6 py-3 text-center text-base font-semibold text-white transition-all duration-200 hover:bg-secondary-600 hover:shadow-lg sm:h-20 sm:w-50 sm:text-lg"
          >
            ADOPTER
            <br />
            UN ANIMAL
          </Link>

          <Link
            href="https://www.helloasso.com/associations/moustachu/formulaires/1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-16 w-full max-w-[220px] items-center justify-center rounded-full bg-secondary-500 px-6 py-3 text-center text-base font-semibold text-white transition-all duration-200 hover:bg-secondary-600 hover:text-white sm:h-20 sm:w-50 sm:text-lg"
          >
            FAIRE UN DON
          </Link>
        </div>

        {/* Arguments */}
        <div className="mt-6 flex w-full items-center justify-between gap-2 lg:mt-auto lg:gap-8">
          <h2 className="flex-1 text-center text-xs font-semibold leading-tight text-slate-800 sm:text-sm lg:text-sm">
            Accompagnement à vie
          </h2>

          <span className="text-slate-400">|</span>

          <h2 className="flex-1 text-center text-xs font-semibold leading-tight text-slate-800 sm:text-sm lg:text-sm">
            Medical training
          </h2>

          <span className="text-slate-400">|</span>

          <h2 className="flex-1 text-center text-xs font-semibold leading-tight text-slate-800 sm:text-sm lg:text-sm">
            Expertise NAC
          </h2>
        </div>
      </div>

      {/* Illustration */}
      <div className="pointer-events-none absolute -right-58 top-0 z-0 hidden h-full items-end lg:flex min-[1300px]:right-0">
        <Image
          src={WelcomeAnimal}
          alt="Animal cocasse"
          priority
          className="h-full w-auto object-contain object-bottom"
        />
      </div>
    </section>
  );
}
