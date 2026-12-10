"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  HEADER_CTA_HREF,
  HEADER_CTA_LABEL,
  MAIN_NAV,
  RESOURCE_LINKS,
  type NavDropdown,
  type NavItem,
} from "@/data/nav";

const CONVERSION_NAV = [{ label: "How It Works", href: "/how-it-works/" }];

const NAV_LINK_CLASS =
  "whitespace-nowrap px-2 py-2 font-ui text-xs font-semibold leading-snug text-neutral-700 transition-colors hover:text-brand-600 lg:px-2.5 lg:text-sm xl:px-3";

function Logo() {
  return (
    <Link
      href="/"
      className="group relative flex shrink-0 items-center"
      aria-label="My ESA Therapist, home"
    >
      <div className="relative h-9 w-[116px] flex-none transition-transform duration-300 ease-out group-hover:scale-[1.02] lg:h-10 lg:w-[132px] xl:h-11 xl:w-[148px]">
        <Image
          src="/hero/ESALetterLogo.jpg"
          alt="My ESA Therapist"
          fill
          priority
          sizes="(max-width: 1280px) 132px, 148px"
          className="object-contain object-left"
        />
      </div>
    </Link>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${open ? "rotate-180 text-brand-600" : ""}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CalendarBadgeIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="4" width="14" height="13" rx="2.5" />
      <path d="M3 8h14M7 2.5v3M13 2.5v3" strokeLinecap="round" />
    </svg>
  );
}

function DesktopNavDropdown({
  item,
  isOpen,
  onToggle,
  onClose,
}: {
  item: NavDropdown;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen, onClose]);

  return (
    <div ref={ref} className="relative">
      <div className="relative flex items-center whitespace-nowrap">
        <Link href={item.href} onClick={onClose} className={NAV_LINK_CLASS}>
          {item.label}
        </Link>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-label={`${item.label} submenu`}
          className="rounded-lg p-1 text-neutral-500 transition-colors hover:bg-brand-50 hover:text-brand-600"
        >
          <Chevron open={isOpen} />
        </button>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-1 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-600 transition-transform duration-300 ${isOpen ? "scale-x-100" : "scale-x-0"}`}
        />
      </div>

      <div
        className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 transition-all duration-200 ${isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"}`}
      >
        <div className="rounded-2xl border border-brand-200 bg-white/95 p-2 shadow-card-hover backdrop-blur-xl">
          <Link
            href={item.href}
            onClick={onClose}
            className="mb-1 flex items-center justify-between rounded-xl bg-brand-50 px-3 py-2 text-sm font-bold text-brand-600 transition-colors hover:bg-brand-100"
          >
            <span>{item.viewAllLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
          {item.items.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:bg-brand-50 hover:text-brand-600"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function DesktopNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={`group relative ${NAV_LINK_CLASS}`}>
      {label}
      <span
        aria-hidden="true"
        className="absolute inset-x-2 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-600 transition-transform duration-300 group-hover:scale-x-100"
      />
    </Link>
  );
}

function DesktopResourcesDropdown({
  isOpen,
  onToggle,
  onClose,
}: {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen, onClose]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`relative flex items-center gap-0.5 ${NAV_LINK_CLASS}`}
      >
        Resources
        <Chevron open={isOpen} />
        <span
          aria-hidden="true"
          className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-600 transition-transform duration-300 ${isOpen ? "scale-x-100" : "scale-x-0"}`}
        />
      </button>

      <div
        className={`absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4 transition-all duration-200 ${isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"}`}
      >
        <div className="rounded-2xl border border-brand-200 bg-white/95 p-2 shadow-card-hover backdrop-blur-xl">
          {RESOURCE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-neutral-700 transition-colors duration-150 hover:bg-brand-50 hover:text-brand-600"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function renderDesktopItem(
  item: NavItem,
  openId: string | null,
  setOpenId: (id: string | null) => void,
) {
  if (item.type === "link") {
    return <DesktopNavLink key={item.href} href={item.href} label={item.label} />;
  }
  return (
    <DesktopNavDropdown
      key={item.id}
      item={item}
      isOpen={openId === item.id}
      onToggle={() => setOpenId(openId === item.id ? null : item.id)}
      onClose={() => setOpenId(null)}
    />
  );
}

/**
 * Site header: PawCare floating rounded shelf bar (`1px` + `4px` bottom `#0E5C56` border)
 * combined with Hulio Care's frosted dropdown popovers.
 */
export function Header() {
  const pathname = usePathname();
  const isConversion = pathname === "/apply-now" || pathname === "/apply-now/";

  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenDropdown(null);
        setResourcesOpen(false);
        setMobileExpanded(null);
      }
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const navItems = isConversion ? null : MAIN_NAV;

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 pointer-events-none">
      <header className="pointer-events-auto mx-auto max-w-[82rem] rounded-[12px] border border-brand-600 border-b-[4px] bg-white/95 shadow-paw-shelf backdrop-blur-md transition-shadow duration-300">
        <div className="px-3 sm:px-5">
          <div className="flex h-14 items-center gap-2 lg:h-[4.25rem] lg:gap-3">
            <Logo />

            <nav
              className="hidden min-w-0 flex-1 items-center justify-center lg:flex"
              aria-label="Primary"
            >
              <div className="flex flex-nowrap items-center justify-center">
                {isConversion ? (
                  CONVERSION_NAV.map((link) => (
                    <DesktopNavLink key={link.href} href={link.href} label={link.label} />
                  ))
                ) : (
                  <>
                    {navItems?.map((item) =>
                      renderDesktopItem(item, openDropdown, (id) => {
                        setOpenDropdown(id);
                        if (id) setResourcesOpen(false);
                      }),
                    )}
                    <DesktopResourcesDropdown
                      isOpen={resourcesOpen}
                      onToggle={() => {
                        setResourcesOpen((v) => !v);
                        setOpenDropdown(null);
                      }}
                      onClose={() => setResourcesOpen(false)}
                    />
                  </>
                )}
              </div>
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-2">
              <div className="hidden sm:block">
                <Button
                  href={isConversion ? "#assessment-form" : HEADER_CTA_HREF}
                  size="md"
                  iconBadge={<CalendarBadgeIcon />}
                  className="!min-h-[42px] !py-1 !text-sm lg:!min-h-[44px]"
                >
                  {HEADER_CTA_LABEL}
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative flex h-10 w-10 flex-none items-center justify-center rounded-xl text-neutral-800 transition-colors hover:bg-brand-50 lg:hidden"
              >
                <span className="relative block h-3.5 w-5">
                  <span
                    className={`absolute left-0 top-0.5 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : ""}`}
                  />
                  <span
                    className={`absolute bottom-0.5 left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${open ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""}`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div
          className={`grid overflow-hidden rounded-b-[10px] border-t border-brand-200/70 bg-white transition-all duration-300 ease-out lg:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] border-t-0 opacity-0"}`}
        >
          <div className="flex max-h-[75vh] flex-col overflow-hidden">
            <Container className="flex-1 overflow-y-auto py-4">
              {!isConversion && navItems && (
                <nav className="flex flex-col gap-1">
                  {navItems.map((item, i) => {
                    if (item.type === "link") {
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          style={{ transitionDelay: open ? `${i * 25}ms` : "0ms" }}
                          className={`rounded-xl px-3.5 py-2.5 font-ui text-base font-semibold text-neutral-800 transition-all hover:bg-brand-50 hover:text-brand-600 ${open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                        >
                          {item.label}
                        </Link>
                      );
                    }

                    const expanded = mobileExpanded === item.id;
                    return (
                      <div key={item.id}>
                        <div className="flex items-center gap-1">
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="flex-1 rounded-xl px-3.5 py-2.5 font-ui text-base font-semibold text-neutral-800 hover:bg-brand-50 hover:text-brand-600"
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label} menu`}
                            onClick={() => setMobileExpanded(expanded ? null : item.id)}
                            className="rounded-xl p-2.5 text-neutral-500 hover:bg-brand-50"
                          >
                            <Chevron open={expanded} />
                          </button>
                        </div>
                        {expanded && (
                          <div className="ml-3 border-l border-brand-200 pl-3">
                            {item.items.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="block rounded-xl px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-brand-50 hover:text-brand-600"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              )}

              {!isConversion && (
                <>
                  <p className="mt-4 px-3.5 text-caption text-neutral-400">Resources</p>
                  <nav className="mt-1 flex flex-col gap-1">
                    {RESOURCE_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-neutral-600 hover:bg-brand-50 hover:text-brand-600"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </>
              )}

              {isConversion &&
                CONVERSION_NAV.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 font-ui text-base font-semibold text-neutral-800 hover:bg-brand-50"
                  >
                    {link.label}
                  </Link>
                ))}
            </Container>

            <div className="border-t border-brand-100 bg-white px-4 py-3">
              <Button
                href={isConversion ? "#assessment-form" : HEADER_CTA_HREF}
                size="md"
                iconBadge={<CalendarBadgeIcon />}
                className="w-full justify-between"
              >
                {HEADER_CTA_LABEL}
              </Button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
