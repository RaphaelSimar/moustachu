"use client";

import { IconTipJarEuro } from "@tabler/icons-react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import Decoration1 from "../assets/header-decorations/decoration1.svg";
import Decoration2 from "../assets/header-decorations/decoration2.svg";
import Decoration3 from "../assets/header-decorations/decoration3.svg";
import Decoration4 from "../assets/header-decorations/decoration4.svg";
import Decoration5 from "../assets/header-decorations/decoration5.svg";
import logo from "../assets/logo/moustachu_logo.svg";
import { NavigationProgress } from "./navigation-progress";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((prev) => {
        if (!prev && window.scrollY > 80) return true;
        if (prev && window.scrollY < 40) return false;
        return prev;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ferme le menu après un changement de page
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 flex items-center justify-between overflow-visible bg-primary-500 p-5 pb-4 pl-28 outline outline-1 outline-transparent transition-all duration-300 md:p-10 md:pb-4 md:pl-50 ${
        isScrolled ? "h-[70px]" : "h-[90px] md:h-[100px]"
      }`}
    >
      {/* Logo */}
      <Link
        href="/"
        onClick={closeMenu}
        className={`absolute z-50 left-5 transition-all duration-300 ${
          isScrolled
            ? "translate-y-1/15 lg:-translate-y-3 scale-50"
            : "translate-y-1/5 scale-100"
        }`}
      >
        <Image
          src={logo}
          alt="Moustachu"
          priority
          className="relative w-20 md:w-32 transition-all duration-300 hover:scale-105 hover:drop-shadow-lg"
        />
      </Link>

      {/* Navigation desktop */}
      <nav className="hidden md:block">
        <ul className="flex items-center gap-12 font-semibold">
          <li>
            <Link
              className="text-white transition-colors hover:text-secondary-500"
              href="/"
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              className="text-white transition-colors hover:text-secondary-500"
              href="/animaux"
            >
              Adoption
            </Link>
          </li>
        </ul>
      </nav>

      {/* Actions à droite */}
      <div className="ml-auto flex items-center gap-4">
        {/* Icône de don : visible sur mobile et desktop */}
        <Link
          href="https://www.helloasso.com/associations/moustachu/formulaires/1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Faire un don"
          className="group relative z-50 text-secondary-500"
        >
          <IconTipJarEuro className="h-8 w-8 drop-shadow-lg transition-all duration-300 group-hover:rotate-10 group-hover:scale-120 md:h-[45px] md:w-[45px] md:-translate-y-2" />{" "}
        </Link>

        {/* Bouton burger : mobile uniquement */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isMenuOpen}
          className="relative z-50 text-white md:hidden"
        >
          {isMenuOpen ? (
            <X className="h-8 w-8" />
          ) : (
            <Menu className="h-8 w-8" />
          )}
        </button>
      </div>

      {/* Menu mobile */}
      <div
        className={`absolute left-0 top-full z-40 w-full bg-primary-500 shadow-xl transition-all duration-300 md:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-6 px-6 py-8 font-semibold">
          <Link
            href="/"
            onClick={closeMenu}
            className="text-lg text-white transition-colors hover:text-secondary-500"
          >
            Accueil
          </Link>

          <Link
            href="/animaux"
            onClick={closeMenu}
            className="text-lg text-white transition-colors hover:text-secondary-500"
          >
            Adoption
          </Link>
        </nav>
      </div>

      {/* Décorations */}
      <Image
        src={Decoration1}
        alt=""
        width={80}
        priority
        className={`pointer-events-none absolute z-0 opacity-30 transition-all duration-300 ${
          isScrolled
            ? "bottom-2 left-11 scale-35 md:bottom-5 md:left-20 md:scale-50"
            : "left-18 md:bottom-8 md:left-28"
        }`}
      />

      <Image
        src={Decoration2}
        alt=""
        width={35}
        priority
        className="pointer-events-none absolute bottom-0 left-100 opacity-30"
      />

      <Image
        src={Decoration3}
        alt=""
        width={65}
        priority
        className={`pointer-events-none absolute left-150 opacity-30 transition-all duration-300 ${
          isScrolled ? "bottom-4 scale-75" : "bottom-8"
        }`}
      />

      <Image
        src={Decoration4}
        alt=""
        width={30}
        priority
        className="pointer-events-none absolute -top-1 right-120 hidden opacity-30 md:block"
      />

      <Image
        src={Decoration5}
        alt=""
        width={170}
        priority
        className="pointer-events-none absolute right-0 top-1 hidden opacity-30 md:block"
      />

      <NavigationProgress />
    </header>
  );
}
