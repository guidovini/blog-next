import type { Metadata } from "next";

import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy - Simple",
  description: "How Simple collects, uses, and protects your personal information.",
};

export default function Privacy() {
  return <LegalPage slug="privacy" />;
}
