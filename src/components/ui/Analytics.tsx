"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Simple analytics - tracks page views
// Replace PLAUSIBLE_URL with your actual Plausible Analytics URL if you want
// Or use any other analytics provider

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Track page view
    if (typeof window !== "undefined" && window.location.hostname !== "localhost") {
      // Send page view to analytics
      console.log("[Analytics] Page view:", pathname);
      
      // If using Plausible Analytics, uncomment and add your domain:
      // plausible("pageview", { props: { path: pathname } });
      
      // If using Google Analytics (gtag), uncomment:
      // window.gtag?.("config", "GA_MEASUREMENT_ID", {
      //   page_path: pathname,
      // });
    }
  }, [pathname]);

  return null;
}

// Simple event tracker
export function trackEvent(eventName: string, props?: Record<string, string>) {
  if (typeof window !== "undefined" && window.location.hostname !== "localhost") {
    console.log("[Analytics] Event:", eventName, props);
    
    // Plausible:
    // plausible(eventName, { props });
    
    // Google Analytics:
    // window.gtag?.("event", eventName, props);
  }
}