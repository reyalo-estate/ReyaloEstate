"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultSiteContent, type SiteContentData } from "@/lib/site-content";

const SiteContentContext = createContext<SiteContentData>(defaultSiteContent);

export function useSiteContent() {
  return useContext(SiteContentContext);
}

export function SiteContentProvider({ children, initial }: { children: ReactNode; initial: SiteContentData | null }) {
  const [content, setContent] = useState<SiteContentData>(initial ?? defaultSiteContent);

  useEffect(() => {
    if (initial) return;
    let active = true;
    fetch("/api/content", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (active && result?.success && result.data) {
          setContent({ ...defaultSiteContent, ...result.data });
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [initial]);

  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}
