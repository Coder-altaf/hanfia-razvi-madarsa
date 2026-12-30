"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  LogIn,
  HandHeart,
  HeartHandshake,
} from "lucide-react";

import appConfig from "@/config/app.config";

import {
  publicNavigation,
} from "@/config/navigation.config";

export default function MobileMenu() {
  const pathname = usePathname() || "/";

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const dialogId = useId();

  const [isOpen, setIsOpen] =
    useState(false);

  const [expandedMenu, setExpandedMenu] =
    useState<string | null>(null);

  // Open Menu

  const openMenu = () => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  };

  // Close Menu

  const closeMenu = () => {
    dialogRef.current?.close();

    setIsOpen(false);
    setExpandedMenu(null);
  };

  // Submenu

  const toggleSubmenu = (label: string) => {
    setExpandedMenu((previous) =>
      previous === label ? null : label
    );
  };

  // Active Route

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  // Close Drawer on Desktop

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1280px)"
    );

    const handleChange = (
      event: MediaQueryListEvent
    ) => {
      if (event.matches) {
        dialogRef.current?.close();
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  return (
    <div className="shrink-0 xl:hidden">

      {/* Hamburger Button */}

      <button
        type="button"
        aria-label="Open navigation"
        aria-expanded={isOpen}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        onClick={openMenu}
        className="
          flex size-10 shrink-0
          items-center justify-center
          rounded-lg border border-border
          text-primary
          hover:bg-primary/10
        "
      >
        <Menu size={22} />
      </button>

      {/* Mobile Drawer */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={`${dialogId}-title`}
        onClose={() => {
          setIsOpen(false);
          setExpandedMenu(null);
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            closeMenu();
          }
        }}
        className="
          fixed inset-y-0
          left-auto right-0 m-0
          h-dvh max-h-none
          w-[90vw] max-w-[340px]
          overflow-hidden border-0
          bg-surface p-0
          text-foreground shadow-2xl
          backdrop:bg-black/50
        "
      >

        <div className="flex h-full min-h-0 flex-col">

          {/* Drawer Header */}

          <div className="
            flex shrink-0 items-center
            justify-between gap-3
            bg-primary-dark p-3
          ">

            <Link
              href="/"
              onClick={closeMenu}
              className="flex min-w-0 items-center gap-2"
            >

              <div className="relative size-11 shrink-0 rounded-md bg-white">

                <Image
                  src={appConfig.logo}
                  alt={`${appConfig.name} logo`}
                  fill
                  sizes="44px"
                  className="object-contain"
                />

              </div>

              <div className="min-w-0">

                <span
                  lang="ur"
                  dir="rtl"
                  className="
                    block w-fit text-lg
                    font-bold leading-relaxed
                    text-secondary-light
                  "
                >
                  {appConfig.urduName}
                </span>

                <span
                  id={`${dialogId}-title`}
                  className="
                    block break-words
                    font-serif text-xs
                    font-bold text-white
                  "
                >
                  {appConfig.name}
                </span>

              </div>

            </Link>

            <button
              type="button"
              aria-label="Close navigation"
              onClick={closeMenu}
              className="
                flex size-9 shrink-0
                items-center justify-center
                rounded-lg bg-white/10
                text-white hover:bg-white/20
              "
            >
              <X size={21} />
            </button>

          </div>

          {/* Navigation */}

          <nav
            aria-label="Mobile navigation"
            className="
              min-h-0 flex-1
              overflow-y-auto
              overscroll-contain p-3
            "
          >

            <ul className="space-y-1">

              {publicNavigation.map((item, index) => {

                const hasChildren = Boolean(
                  item.children?.length
                );

                const expanded =
                  expandedMenu === item.label;

                const active =
                  isActive(item.href) ||
                  Boolean(
                    item.children?.some(
                      (child) =>
                        isActive(child.href)
                    )
                  );

                const submenuId =
                  `${dialogId}-submenu-${index}`;

                const Icon =
                  item.href === "/donations"
                    ? HandHeart
                    : item.href === "/sponsorship"
                      ? HeartHandshake
                      : null;

                const itemClass = `
                  flex min-h-10 w-full
                  items-center justify-between
                  gap-2 rounded-lg
                  px-3 py-2
                  text-start text-sm
                  font-medium transition-colors
                  ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-primary/5"
                  }
                `;

                return (
                  <li key={item.label}>

                    {hasChildren ? (

                      <>

                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={submenuId}
                          onClick={() =>
                            toggleSubmenu(item.label)
                          }
                          className={itemClass}
                        >

                          {item.label}

                          <ChevronDown
                            size={16}
                            className={`
                              shrink-0
                              transition-transform
                              ${
                                expanded
                                  ? "rotate-180"
                                  : ""
                              }
                            `}
                          />

                        </button>

                        <ul
                          id={submenuId}
                          hidden={!expanded}
                          className="
                            my-1 ml-3 space-y-1
                            border-l border-border
                            pl-2
                          "
                        >

                          {item.children?.map((child) => (

                            <li key={child.href}>

                              <Link
                                href={child.href}
                                onClick={closeMenu}
                                aria-current={
                                  pathname === child.href
                                    ? "page"
                                    : undefined
                                }
                                className={`
                                  block rounded-md
                                  px-3 py-2 text-xs
                                  leading-5
                                  ${
                                    pathname === child.href
                                      ? "bg-primary text-white"
                                      : "text-gray-600 hover:bg-primary/10 hover:text-primary"
                                  }
                                `}
                              >
                                {child.label}
                              </Link>

                            </li>

                          ))}

                        </ul>

                      </>

                    ) : (

                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={
                          pathname === item.href
                            ? "page"
                            : undefined
                        }
                        className={itemClass}
                      >

                        <span>{item.label}</span>

                        {Icon && (
                          <Icon
                            size={17}
                            className="shrink-0 text-primary"
                          />
                        )}

                      </Link>

                    )}

                  </li>
                );
              })}

            </ul>

          </nav>

          {/* Bottom Actions */}

          <div className="
            shrink-0 space-y-2
            border-t border-border
            bg-background p-3
          ">

            <Link
              href="/admissions/apply"
              onClick={closeMenu}
              className="
                flex min-h-11 w-full
                items-center justify-center
                gap-2 rounded-lg
                bg-secondary px-3 py-2
                text-sm font-semibold
                text-primary-dark
                hover:bg-secondary-light
              "
            >

              <GraduationCap size={18} />

              Apply for Admission

            </Link>

            <Link
              href="/login"
              onClick={closeMenu}
              className="
                flex min-h-10 w-full
                items-center justify-center
                gap-2 rounded-lg
                border border-primary
                px-3 py-2 text-sm
                font-semibold text-primary
                hover:bg-primary/5
              "
            >

              <LogIn size={17} />

              Student Login

            </Link>

          </div>

        </div>

      </dialog>

    </div>
  );
}