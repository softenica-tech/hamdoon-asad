"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { usePathname } from "next/navigation"

export default function AOSProvider({ children }) {
  const pathname = usePathname();
  
  useEffect(() => {
    AOS.init({
      once: true,        // ✅ animate only once
      duration: 800,
      easing: "ease-out-cubic",
      offset: 120,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [pathname]);

  return children;
}
