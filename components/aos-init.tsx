"use client";

import "aos/dist/aos.css";

import AOS from "aos";
import { useEffect } from "react";

export default function AOSInit() {
  useEffect(() => {
    AOS.init({
      once: true,
      disable: "phone",
      duration: 700,
      easing: "ease-out-cubic",
    });
  }, []);

  return null;
}
