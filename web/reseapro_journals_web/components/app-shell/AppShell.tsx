"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar/desktop";
import { JournalAlphabetFilterProvider } from "@/components/navbar/JournalAlphabetFilterContext";
import { JournalNavigationProvider } from "@/components/navbar/JournalNavigationContext";
import BackToTopButton from "@/components/back-to-top/BackToTopButton";
import SiteFooter from "@/components/site-footer/SiteFooter";

let sessionRequest: Promise<boolean> | null = null;

function getAuthenticatedSession() {
  if (!sessionRequest) {
    sessionRequest = fetch("/api/auth/session", {
      cache: "no-store",
      credentials: "same-origin",
    })
      .then((response) => response.ok ? response.json() : { authenticated: false })
      .then((data) => Boolean(data?.authenticated))
      .catch(() => false);
  }
  return sessionRequest;
}

export default function AppShell({ children, supportsJournalFilters }: { children: ReactNode; supportsJournalFilters: boolean }) {
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const authRoutes = ["/login", "/signup", "/forgot-password", "/verify-passcode", "/set-new-password"];
  const isAuthRoute = pathname ? authRoutes.includes(pathname) || pathname.startsWith("/auth/") : false;

  useEffect(() => {
    let active = true;
    getAuthenticatedSession().then((authenticated) => {
      if (active) setIsAuthenticated(authenticated);
    });
    function handleAuthChanged() {
      setIsAuthenticated(true);
    }
    window.addEventListener("reseapro-auth-changed", handleAuthChanged);
    return () => {
      active = false;
      window.removeEventListener("reseapro-auth-changed", handleAuthChanged);
    };
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
    }).catch(() => undefined);
    setIsAuthenticated(false);
    window.location.assign("/");
  }

  return (
    <JournalAlphabetFilterProvider>
      <JournalNavigationProvider>
        <Navbar supportsJournalFilters={supportsJournalFilters} isAuthenticated={isAuthenticated} onLogout={logout} />
        {children}
        {isAuthRoute ? <SiteFooter /> : null}
        <BackToTopButton />
      </JournalNavigationProvider>
    </JournalAlphabetFilterProvider>
  );
}
