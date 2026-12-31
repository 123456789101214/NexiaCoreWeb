import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { terms } from "@/constants/policyData";

export const metadata: Metadata = {
  title: "Terms and Conditions | NexiaCore",
  description: "The terms for using NexiaCore, provided by NodeXstack Software Solutions.",
  alternates: { canonical: terms.path },
};

export default function TermsPage() {
  return <PolicyPage policy={terms} />;
}
