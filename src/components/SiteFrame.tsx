"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { chapters } from "@/content/chapters";

/**
 * Wraps every page and names the current one in `data-page`, so a page can bring
 * its own palette (see the faith page in globals.css) to the masthead and footer too.
 */
export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const page = chapters.find((c) => c.href === pathname)?.tone ?? "home";
  return (
    <div className="site" data-page={page}>
      {children}
    </div>
  );
}
