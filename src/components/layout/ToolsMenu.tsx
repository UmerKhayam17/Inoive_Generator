"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { TOOL_MENU } from "@/data/tools";
import { cn } from "@/lib/utils";

/** Desktop "Tools" mega menu: every feature, grouped, one click away. */
export function ToolsMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const hoverOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div ref={ref} className="relative" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="tools-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
          (active || open) && "text-foreground",
        )}
      >
        Tools
        <ChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id="tools-menu"
          className="fixed inset-x-0 top-24 z-50 px-6 lg:px-8"
          onMouseEnter={hoverOpen}
          onMouseLeave={hoverClose}
        >
          <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-popover p-6 text-popover-foreground shadow-elegant">
            <div className="grid gap-8 lg:grid-cols-3">
              {TOOL_MENU.map((section) => (
                <div key={section.id}>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {section.title}
                  </p>
                  <ul className="mt-3 grid gap-1">
                    {section.items.map(({ icon: Icon, ...item }) => (
                      <li key={item.slug}>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted",
                            pathname === item.href && "bg-muted",
                          )}
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold">{item.name}</span>
                            <span className="block text-xs text-muted-foreground">
                              {item.blurb}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">
                Free, no signup. Everything runs and saves in your browser.
              </span>
              <Link href="/tools" className="inline-flex items-center gap-1 font-semibold text-primary">
                All tools and country generators <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Grouped tool links for the mobile menu. */
export function MobileToolsList({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return (
    <div className="grid gap-4 px-3 py-3">
      {TOOL_MENU.map((section) => (
        <div key={section.id}>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {section.title}
          </p>
          <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
            {section.items.map(({ icon: Icon, ...item }) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-md px-2 py-2 text-sm font-medium hover:bg-muted",
                    pathname === item.href && "bg-muted",
                  )}
                >
                  <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
