"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brain, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems, aiItems, accountItems, isActivePath, type NavItem } from "./nav-items";

function NavGroup({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title?: string;
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div>
      {title && (
        <p className="px-3 mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">{title}</p>
      )}
      <div className="space-y-0.5">
        {items.map(({ href, label, icon: Icon }) => {
          const active = isActivePath(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-3 lg:py-2 text-base lg:text-sm font-medium transition-colors",
                active ? "bg-soul-50 text-soul-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <Icon className={cn("h-5 w-5 lg:h-4 lg:w-4 shrink-0", active ? "text-soul-600" : "text-gray-400")} />
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

// Desktop: fixed sidebar. Phone/tablet: slide-in menu opened from the header button.
export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {/* Dimmed backdrop behind the phone menu */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-gray-900/40 transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        aria-label="Main menu"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-gray-200 bg-white transition-transform duration-200",
          "lg:z-40 lg:w-60 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between gap-2.5 border-b border-gray-200 px-5 pt-[env(safe-area-inset-top)]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-soul-600">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 leading-none">SoulT</p>
              <p className="text-xs text-gray-500 leading-none mt-0.5">AI Council</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-4 space-y-4">
          <NavGroup items={navItems} pathname={pathname} onNavigate={onClose} />
          <NavGroup title="AI Layer" items={aiItems} pathname={pathname} onNavigate={onClose} />
          <NavGroup title="Account" items={accountItems} pathname={pathname} onNavigate={onClose} />
        </nav>

        <div className="border-t border-gray-200 px-5 py-4 pb-safe">
          <p className="text-xs text-gray-400">soulty.one · Phase 2</p>
        </div>
      </aside>
    </>
  );
}
