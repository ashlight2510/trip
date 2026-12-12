"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, ADSENSE_SLOT } from "@/lib/adsense";

type Props = {
  className?: string;
  /** Unique key when multiple units share a page — remounts push a new fill. */
  slotKey?: string;
};

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/**
 * Responsive AdSense unit. Keep off interactive map surfaces —
 * use on explore/place/content pages where accidental clicks are less likely.
 */
export function AdSenseUnit({ className = "", slotKey = "default" }: Props) {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers / missing script — ignore.
    }
  }, [slotKey]);

  return (
    <div
      className={`flex w-full justify-center overflow-hidden ${className}`}
      style={{ minHeight: 90, minWidth: 250 }}
      aria-label="광고"
    >
      <ins
        key={slotKey}
        className="adsbygoogle"
        style={{ display: "block", width: "100%", minHeight: 90 }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={ADSENSE_SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
