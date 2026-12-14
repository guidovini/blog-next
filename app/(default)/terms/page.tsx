import type { Metadata } from "next";

import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service - Simple",
  description: "The terms and conditions that govern your use of Simple.",
};

export default function Terms() {
  return <LegalPage slug="terms" />;
}
