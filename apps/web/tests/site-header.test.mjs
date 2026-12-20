import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { loadSource } from "./load-source.mjs";

test("the homepage header includes guest links before the session check completes", () => {
  const { SiteHeader } = loadSource("../src/components/landing/site-header.tsx", {
    "next/link": "a",
    "@tanstack/react-query": { useQuery: () => ({ isLoading: true }) },
    "@/components/ui/avatar": { Avatar: "span" },
    "@/components/ui/logo": { Logo: () => null },
    "@/components/ui/sheet": { Sheet: () => null },
    "@/components/navigation/floating-nav-surface": { FloatingNavSurface: () => null },
    "@/lib/api": {},
    "@/lib/auth": {},
    "@/lib/auth-redirect": {},
    "./landing-page.module.css": { homeActions: "desktop-actions" },
  });

  const html = renderToStaticMarkup(createElement(SiteHeader, { variant: "home" }));
  const desktop = html.match(/<div class="desktop-actions">(.*?)<\/div>/s)?.[1] ?? "";
  assert.match(desktop, /href="\/login"[^>]*>Log in<\/a>/);
  assert.match(desktop, /href="\/register"[^>]*>Get Started<\/a>/);
});
