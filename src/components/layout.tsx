import type * as React from "react";

import { Link, usePath } from "@/router";
import { cn } from "@/lib/utils";
import { DISCORD_INVITE } from "@/data/links";
import logoIcon from "@/logo-icon.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  // The full label is too wide for a phone header, so the nav shows `short` there.
  { to: "/schedule", label: "Meetings & Competitions", short: "Schedule" },
  { to: "/contact", label: "Contact" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const path = usePath();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur">
        <nav className="container mx-auto flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight whitespace-nowrap">
            <img src={logoIcon} alt="" aria-hidden="true" className="h-8 w-8 shrink-0 object-contain" />
            Cubing at DVHS
          </Link>
          <ul className="flex items-center gap-1">
            {NAV.slice(1).map(item => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={path === item.to ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-md px-2 text-sm font-medium whitespace-nowrap transition-colors sm:px-3",
                    "hover:bg-accent hover:text-accent-foreground",
                    path === item.to ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                  )}
                >
                  {item.short ? (
                    <>
                      <span className="sm:hidden">{item.short}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </>
                  ) : (
                    item.label
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-24 border-t py-10">
        <div className="container mx-auto flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-medium text-foreground">DVHS Speedcubing Club</div>
            <div>Dougherty Valley High School · San Ramon, CA</div>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {NAV.map(item => (
              <Link key={item.to} to={item.to} className="hover:text-foreground hover:underline">
                {item.label}
              </Link>
            ))}
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground hover:underline"
            >
              Discord
            </a>
            <a href="mailto:support@mseung.dev" className="hover:text-foreground hover:underline">
              support@mseung.dev
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** Standard page heading used at the top of every subpage. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="container mx-auto max-w-3xl pt-14 pb-10">
      {eyebrow ? (
        <div className="mb-3 text-sm font-medium tracking-widest text-muted-foreground uppercase">{eyebrow}</div>
      ) : null}
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      {children ? <p className="mt-5 text-lg text-pretty text-muted-foreground">{children}</p> : null}
    </div>
  );
}
