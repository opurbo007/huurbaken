"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ButtonLink } from "@/components/button";
import { LanguageSwitcher } from "@/components/language-switcher";

export function MobileMenu() {
  const t = useTranslations("header");
  const nav = useTranslations("navigation");
  const accessibility = useTranslations("accessibility");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function toggleMenu() {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (dialog.open) {
      dialog.close();
    } else {
      dialog.showModal();
      setIsOpen(true);
    }
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? t("closeMenu") : t("openMenu")}
        aria-expanded={isOpen}
        aria-controls="site-mobile-menu"
        onClick={toggleMenu}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-petrol hover:bg-petrol-pale lg:hidden"
      >
        {isOpen ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <Menu aria-hidden="true" className="size-6" />
        )}
      </button>
      <dialog
        ref={dialogRef}
        id="site-mobile-menu"
        aria-labelledby="mobile-menu-heading"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="mobile-menu"
      >
        <div className="flex min-h-dvh flex-col bg-cream px-6 pb-8 pt-5 text-ink">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={closeMenu}
              aria-label={accessibility("homeLink")}
              className="inline-flex min-h-11 items-center"
            >
              <Image
                src="/brand/logo-full.svg"
                alt={accessibility("brandLogo")}
                width={162}
                height={36}
                priority
              />
            </Link>
            <button
              type="button"
              autoFocus
              aria-label={t("closeMenu")}
              onClick={closeMenu}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-petrol hover:bg-petrol-pale"
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>
          <h2 id="mobile-menu-heading" className="sr-only">
            {t("menuHeading")}
          </h2>
          <nav aria-label={nav("label")} className="mt-10 flex flex-col">
            <Link
              href="/"
              onClick={closeMenu}
              className="flex min-h-12 items-center border-b border-cream-dark text-lg font-medium"
            >
              {nav("home")}
            </Link>
            <Link
              href="/how-it-works"
              onClick={closeMenu}
              className="flex min-h-12 items-center border-b border-cream-dark text-lg font-medium"
            >
              {nav("approach")}
            </Link>
            <Link
              href="/about"
              onClick={closeMenu}
              className="flex min-h-12 items-center border-b border-cream-dark text-lg font-medium"
            >
              {nav("about")}
            </Link>
            <Link
              href="/faq"
              onClick={closeMenu}
              className="flex min-h-12 items-center border-b border-cream-dark text-lg font-medium"
            >
              {nav("faq")}
            </Link>
            <Link
              href="/contact"
              onClick={closeMenu}
              className="flex min-h-12 items-center border-b border-cream-dark text-lg font-medium"
            >
              {nav("contact")}
            </Link>
          </nav>
          <div className="mt-7">
            <LanguageSwitcher onNavigate={closeMenu} />
          </div>
          <ButtonLink
            href="/contact"
            onClick={closeMenu}
            className="mt-7 w-full"
          >
            {t("cta")}
          </ButtonLink>
        </div>
      </dialog>
    </>
  );
}
