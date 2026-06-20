"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com";

let initialized = false;

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!KEY) return;
    if (!initialized) {
      posthog.init(KEY, {
        api_host: HOST,
        capture_pageview: false,
        capture_pageleave: true,
        person_profiles: "identified_only",
      });
      initialized = true;
    }
  }, []);

  useEffect(() => {
    if (!KEY || !initialized) return;
    posthog.capture("$pageview", { $current_url: window.location.href });
  }, [pathname]);

  return null;
}
