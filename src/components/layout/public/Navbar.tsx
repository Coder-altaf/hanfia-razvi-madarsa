"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import {
  publicNavigation,
  type NavigationItem,
} from "@/config/navigation.config";

export default function Navbar() {
  const pathname = usePathname() || "/";

  const navbarRef = useRef<HTMLElement>(null);

  const [openDropdown, setOpenDropdown] =
    useState<string | null>(null);

  // Active Route

  const isActive = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  const isMenuActive = (
    item: NavigationItem
  ): boolean => {
    return (
      isActive(item.href) ||
      Boolean(
        item.children?.some((child) =>
          isActive(child.href)
        )
      )
    );
  };

  // Outside Click

  useEffect(() => {
    const handleOutsideClick = (
      event: PointerEvent
    ) => {
      if (
        event.target instanceof Node &&
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdown((previous) =>
      previous === label ? null : label
    );
  };

  return (
    <nav
      ref={navbarRef}
      aria-label="Main navigation"
      className="ml-auto hidden shrink-0 xl:block"
    >

      <ul className="flex items-center gap-2 2xl:gap-3">

        {publicNavigation.map((item, index) => {

          const hasChildren = Boolean(
            item.children?.length
          );

          const active = isMenuActive(item);

          const isOpen =
            openDropdown === item.label;

          const dropdownId =
            `desktop-dropdown-${index}`;

          const alignRight =
            index >= publicNavigation.length / 2;

          const isDonation =
            item.href === "/donations";

          const linkClass = `
            relative flex min-h-10
            items-center gap-1
            whitespace-nowrap px-1 py-2
            text-xs font-semibold
            transition-colors
            hover:text-primary
            2xl:text-[13px]
            ${
              active
                ? "text-primary"
                : "text-foreground"
            }
          `;

          return (
            <li
              key={item.label}
              className="relative"
              onKeyDown={(event) => {
                if (
                  event.key === "Escape" &&
                  isOpen
                ) {
                  setOpenDropdown(null);

                  event.currentTarget
                    .querySelector("button")
                    ?.focus();
                }
              }}
            >

              {/* Dropdown Trigger */}

              {hasChildren ? (

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={dropdownId}
                  onClick={() =>
                    toggleDropdown(item.label)
                  }
                  className={linkClass}
                >
                  {item.label}

                  <ChevronDown
                    size={12}
                    className={`
                      shrink-0 transition-transform
                      ${
                        isOpen
                          ? "rotate-180"
                          : ""
                      }
                    `}
                  />

                  {active && (
                    <span className="
                      absolute inset-x-0
                      bottom-0 h-0.5
                      rounded-full bg-secondary
                    " />
                  )}

                </button>

              ) : (

                /* Direct Navigation Link */

                <Link
                  href={item.href}
                  aria-current={
                    pathname === item.href
                      ? "page"
                      : undefined
                  }
                  onClick={() =>
                    setOpenDropdown(null)
                  }
                  className={`
                    ${linkClass}
                    ${
                      isDonation
                        ? "!text-primary"
                        : ""
                    }
                  `}
                >

                  {item.label}

                  {active && (
                    <span className="
                      absolute inset-x-0
                      bottom-0 h-0.5
                      rounded-full bg-secondary
                    " />
                  )}

                </Link>

              )}

              {/* Dropdown Menu */}

              {hasChildren && (

                <div
                  id={dropdownId}
                  hidden={!isOpen}
                  className={`
                    absolute top-full z-50
                    mt-1 w-[220px]
                    max-h-[60dvh]
                    overflow-y-auto
                    rounded-lg border
                    border-border
                    border-t-[3px]
                    border-t-secondary
                    bg-surface p-1.5
                    shadow-xl
                    ${
                      alignRight
                        ? "end-0"
                        : "start-0"
                    }
                  `}
                >

                  <ul className="space-y-0.5">

                    {item.children?.map((child) => (

                      <li key={child.href}>

                        <Link
                          href={child.href}
                          aria-current={
                            pathname === child.href
                              ? "page"
                              : undefined
                          }
                          onClick={() =>
                            setOpenDropdown(null)
                          }
                          className={`
                            flex min-h-9
                            items-center
                            justify-between gap-2
                            rounded-md px-2.5 py-2
                            text-xs font-medium
                            transition-colors
                            ${
                              pathname === child.href
                                ? "bg-primary text-white"
                                : "text-foreground hover:bg-primary/10 hover:text-primary"
                            }
                          `}
                        >

                          <span className="min-w-0 break-words">
                            {child.label}
                          </span>

                          <ChevronRight
                            size={13}
                            className="shrink-0"
                          />

                        </Link>

                      </li>

                    ))}

                  </ul>

                </div>

              )}

            </li>
          );
        })}

      </ul>

    </nav>
  );
}