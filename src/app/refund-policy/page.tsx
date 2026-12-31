import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { refundPolicy } from "@/constants/policyData";

export const metadata: Metadata = {
  title: "Refund Policy | NexiaCore",
  description: "When NexiaCore gives money back for a paid plan, and how to ask for it.",
  alternates: { canonical: refundPolicy.path },
};

export default function RefundPolicyPage() {
  return <PolicyPage policy={refundPolicy} />;
}
