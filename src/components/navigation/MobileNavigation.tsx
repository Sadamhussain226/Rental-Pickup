"use client";

import { ChevronRight, MapPin, Menu, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CallButton } from "@/components/ui/CallButton";
import { EmailButton } from "@/components/ui/EmailButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BUSINESS_INFO } from "@/data/business";
import { IMAGE_PATHS } from "@/data/images";
import { HEADER_WHATSAPP_MESSAGE, NAVIGATION_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";

const DRAWER_TRANSITION_MS = 250;

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const openMenu = useCallback(() => {
    setIsRendered(true);
    setIsOpen(true);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    setIsVisible(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        triggerButtonRef.current?.focus();
      });
    }
  }, []);

  // Animate drawer entry and exit smoothly
  useEffect(() => {
    if (isOpen && isRendered) {
      const frame = requestAnimationFrame(() => {
        setIsVisible(true);
        closeButtonRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }

    if (!isOpen && isRendered) {
      const timer = window.setTimeout(() => {
        setIsRendered(false);
      }, DRAWER_TRANSITION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, isRendered]);

  // Prevent background scrolling while drawer is open and restore on close/unmount
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Keyboard support (Escape & focus trap) and desktop breakpoint auto-close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        closeMenu(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen, closeMenu]);

  const drawerContent =
    isRendered && typeof document !== "undefined"
      ? createPortal(
          <div className="fixed inset-0 z-50 lg:hidden" role="presentation">
            {/* Backdrop */}
            <div
              aria-hidden="true"
              onClick={() => closeMenu(true)}
              className={cn(
                "fixed inset-0 bg-navy/60 backdrop-blur-[2px] transition-opacity duration-250 ease-out",
                isVisible ? "opacity-100" : "opacity-0"
              )}
            />

            {/* Slide-over drawer */}
            <div
              ref={drawerRef}
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              className={cn(
                "fixed inset-y-0 right-0 flex w-80 max-w-[88vw] flex-col bg-white shadow-2xl transition-transform duration-250 ease-out",
                isVisible ? "translate-x-0" : "translate-x-full"
              )}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between gap-3 border-b border-navy/10 bg-white px-4 py-3.5">
                <a
                  href="#top"
                  onClick={() => closeMenu(false)}
                  className="inline-flex min-w-0 items-center gap-2.5 rounded-lg"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-navy/10 bg-white p-0.5 shadow-xs">
                    <Image
                      src={IMAGE_PATHS.logo.src}
                      alt={IMAGE_PATHS.logo.alt}
                      width={88}
                      height={88}
                      className="h-full w-full rounded-full object-contain"
                    />
                  </span>
                  <span className="truncate text-sm font-bold text-navy">
                    {BUSINESS_INFO.name}
                  </span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => closeMenu(true)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-navy/20 bg-light-bg text-navy transition-colors hover:border-teal hover:text-teal active:scale-[0.98]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Touch-friendly Navigation Links */}
              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-4 py-4"
              >
                <ul className="space-y-1.5">
                  {NAVIGATION_ITEMS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => closeMenu(false)}
                        className="flex min-h-12 items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold text-navy transition-colors hover:bg-light-bg hover:text-teal active:bg-light-bg"
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className="h-4 w-4 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Drawer Direct Contact Footer */}
              <div className="space-y-2.5 border-t border-navy/10 bg-light-bg p-4">
                <p className="flex items-center gap-1.5 text-xs font-medium text-slate">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                  <span>{BUSINESS_INFO.location}</span>
                </p>

                <WhatsAppButton
                  label="WhatsApp Inquiry"
                  message={HEADER_WHATSAPP_MESSAGE}
                  variant="accent"
                  size="md"
                  fullWidth
                />

                <div className="grid grid-cols-2 gap-2">
                  <CallButton
                    label="Call"
                    variant="primary"
                    size="sm"
                    fullWidth
                  />
                  <EmailButton
                    label="Email"
                    variant="outline"
                    size="sm"
                    fullWidth
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="lg:hidden">
      <button
        ref={triggerButtonRef}
        type="button"
        onClick={() => (isOpen ? closeMenu(true) : openMenu())}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy transition-colors hover:border-teal hover:bg-light-bg hover:text-teal active:scale-[0.98]"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {drawerContent}
    </div>
  );
}
