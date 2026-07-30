/**
 * A tiny history-based router. The Bun server serves index.html for every
 * unmatched route, so deep links work without any extra config.
 */

import * as React from "react";

const PathContext = React.createContext("/");

function normalize(path: string) {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function navigate(to: string) {
  if (normalize(to) === normalize(location.pathname)) return;
  history.pushState({}, "", to);
  dispatchEvent(new PopStateEvent("popstate"));
  scrollTo({ top: 0 });
}

export function usePath() {
  return normalize(React.useContext(PathContext));
}

export function Router({ children }: { children: React.ReactNode }) {
  const path = React.useSyncExternalStore(
    onChange => {
      addEventListener("popstate", onChange);
      return () => removeEventListener("popstate", onChange);
    },
    () => location.pathname,
    () => "/",
  );

  return <PathContext.Provider value={path}>{children}</PathContext.Provider>;
}

export function Link({
  to,
  onClick,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { to: string }) {
  return (
    <a
      href={to}
      onClick={e => {
        onClick?.(e);
        // Let the browser handle modified clicks (new tab, download, etc.)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to);
      }}
      {...props}
    />
  );
}
