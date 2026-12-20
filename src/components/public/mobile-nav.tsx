"use client";
import { useRef, type ReactNode } from "react";
export function MobileNav({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <details
      className="mobile-nav"
      ref={menu}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          menu.current?.querySelector("summary")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <summary aria-label="Menu">
        <span />
      </summary>
      <nav aria-label="Mobile navigation" onClick={close}>
        {children}
      </nav>
    </details>
  );
}
