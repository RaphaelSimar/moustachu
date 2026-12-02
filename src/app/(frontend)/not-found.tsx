// app/not-found.tsx
import { ScrollToTop } from "@/components/scroll-to-top";
import { IconHomeSearch } from "@tabler/icons-react";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable | Moustachu",
};

export default function NotFound() {
  return (
    <main className="flex w-full flex-col items-center gap-6 p-5 py-20 text-center md:p-28">
      <ScrollToTop />
      <IconHomeSearch className="text-primary-500" size={64} />

      <p className="text-6xl font-bold text-primary-500 md:text-8xl">404</p>

      <h1 className="text-2xl font-bold text-primary-700 md:text-4xl">
        Oupsi, ce Moustachu s'est échappé !
      </h1>

      <p className="max-w-xl text-lg text-slate-600">
        La page que vous cherchez n'existe pas (encore ?) ou a été déplacée.
      </p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-3 rounded-sm bg-primary-500 px-8 py-4 text-xl font-semibold text-white shadow-md transition-[gap,background-color] duration-300 hover:gap-5 hover:bg-primary-600"
        >
          Retour à l'accueil
          <ArrowRight className="h-5 w-5" />
        </Link>

        <Link
          href="/animaux"
          className="inline-flex items-center justify-center rounded-sm border-2 border-primary-500 px-8 py-4 text-xl font-semibold text-primary-500 transition-colors duration-300 hover:bg-primary-50"
        >
          Voir nos animaux
        </Link>
      </div>
    </main>
  );
}
