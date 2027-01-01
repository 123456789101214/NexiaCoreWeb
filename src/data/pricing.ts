export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface Plan {
  name: string;
  badge: string;
  price: string;
  annualPrice?: string;
  annualBillingNote?: string;
  period: string;
  desc: string;
  features: PlanFeature[];
  buttonText: string;
  link: string;
  popular: boolean;
}

const DEFAULT_REGISTER_URL = "https://app.nexiacore.shop/register";

/**
 * Only allow safe external HTTPS links, in-page anchors (#contact),
 * or relative app paths (/register). Blocks javascript: / data: / protocol-relative URLs.
 */
export function sanitizePlanLink(rawLink: unknown): string {
  if (typeof rawLink !== "string") return DEFAULT_REGISTER_URL;

  const trimmed = rawLink.trim();
  if (!trimmed) return DEFAULT_REGISTER_URL;

  if (trimmed.startsWith("#") || (trimmed.startsWith("/") && !trimmed.startsWith("//"))) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return DEFAULT_REGISTER_URL;
  }

  return DEFAULT_REGISTER_URL;
}

export function isExternalLink(link: string): boolean {
  return link.startsWith("https://");
}

/**
 * The same text as server/services/planCards.js in the POS project. Change both together.
 * Used if the backend API is cold-starting, unreachable, or returns malformed data.
 */
export const FALLBACK_PLANS: Plan[] = [
  {
    name: "Free",
    badge: "",
    price: "Rs. 0",
    period: "/ forever",
    desc: "Try NexiaCore with the essentials. No credit card required.",
    features: [
      { text: "Up to 500 Products", included: true },
      { text: "2 Staff Accounts + Owner", included: true },
      { text: "Billing with Discounts, Split Payment & Returns", included: true },
      { text: "Stock, Suppliers & Purchases (GRN)", included: true },
      { text: "Barcode Scanning & Label Printing", included: true },
      { text: "VAT Bills & Tax Invoices", included: true },
      { text: "Customer Credit (up to 10 customers)", included: true },
      { text: "Email & WhatsApp Support", included: true },
      { text: "Sell Without Internet", included: false },
      { text: "Daily Cash Count", included: false },
      { text: "Excel Product Import", included: false },
      { text: "Sales Reports & Profit", included: false },
      { text: "Expiry & Low Stock Alerts", included: false },
      { text: "Your Own Online Store", included: false },
    ],
    buttonText: "Get Started Free",
    link: "https://app.nexiacore.shop/register",
    popular: false,
  },
  {
    name: "Starter",
    badge: "Recommended",
    price: "Rs. 1,490",
    period: "/ month",
    desc: "Everything a shop needs: reports, alerts, an online store and selling without internet.",
    features: [
      { text: "Up to 2,000 Products", included: true },
      { text: "3 Staff Accounts + Owner", included: true },
      { text: "Billing with Discounts, Split Payment & Returns", included: true },
      { text: "Stock, Suppliers & Purchases (GRN)", included: true },
      { text: "Barcode Scanning & Label Printing", included: true },
      { text: "VAT Bills & Tax Invoices", included: true },
      { text: "Unlimited Customer Credit (Naya Potha)", included: true },
      { text: "Email & WhatsApp Support", included: true },
      { text: "Sell Without Internet", included: true },
      { text: "Daily Cash Count", included: true },
      { text: "Excel Product Import", included: true },
      { text: "Sales Reports & Profit", included: true },
      { text: "Expiry & Low Stock Alerts", included: true },
      { text: "Your Own Online Store", included: true },
    ],
    buttonText: "Start 14-Day Free Trial",
    link: "https://app.nexiacore.shop/register",
    popular: true,
  },
  {
    name: "Pro",
    badge: "",
    price: "Rs. 2,990",
    period: "/ month",
    desc: "For a busy shop with more products and more staff.",
    features: [
      { text: "Up to 5,000 Products", included: true },
      { text: "10 Staff Accounts + Owner", included: true },
      { text: "Billing with Discounts, Split Payment & Returns", included: true },
      { text: "Stock, Suppliers & Purchases (GRN)", included: true },
      { text: "Barcode Scanning & Label Printing", included: true },
      { text: "VAT Bills & Tax Invoices", included: true },
      { text: "Unlimited Customer Credit (Naya Potha)", included: true },
      { text: "Priority Support", included: true },
      { text: "Sell Without Internet", included: true },
      { text: "Daily Cash Count", included: true },
      { text: "Excel Product Import", included: true },
      { text: "Sales Reports & Profit", included: true },
      { text: "Expiry & Low Stock Alerts", included: true },
      { text: "Your Own Online Store", included: true },
    ],
    buttonText: "Start 14-Day Free Trial",
    link: "https://app.nexiacore.shop/register",
    popular: false,
  },
  {
    name: "Enterprise",
    badge: "",
    price: "Rs. 7,500",
    period: "/ month",
    desc: "For one big, busy shop that wants personal help.",
    features: [
      { text: "Unlimited Products", included: true },
      { text: "Unlimited Staff", included: true },
      { text: "We Set Up Your Shop & Import Products", included: true },
      { text: "Staff Training", included: true },
      { text: "Billing with Discounts, Split Payment & Returns", included: true },
      { text: "Stock, Suppliers & Purchases (GRN)", included: true },
      { text: "Barcode Scanning & Label Printing", included: true },
      { text: "VAT Bills & Tax Invoices", included: true },
      { text: "Unlimited Customer Credit (Naya Potha)", included: true },
      { text: "Direct WhatsApp Support", included: true },
      { text: "Sell Without Internet", included: true },
      { text: "Daily Cash Count", included: true },
      { text: "Excel Product Import", included: true },
      { text: "Sales Reports & Profit", included: true },
      { text: "Expiry & Low Stock Alerts", included: true },
      { text: "Your Own Online Store", included: true },
    ],
    buttonText: "Contact Sales",
    link: "#contact",
    popular: false,
  },
];

// Backward-compatible export for existing imports
export const PLANS: Plan[] = FALLBACK_PLANS;

/**
 * Runtime validator/normalizer for live API payloads (`GET /api/public/plans`).
 * Drops malformed entries and falls back to FALLBACK_PLANS if nothing valid remains.
 */
export function parsePlansPayload(payload: unknown): Plan[] {
  const list = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object" && Array.isArray((payload as { data?: unknown }).data)
      ? (payload as { data: unknown[] }).data
      : null;

  if (!list || list.length === 0) return FALLBACK_PLANS;

  const validated: Plan[] = [];

  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const doc = item as Record<string, unknown>;

    if (
      typeof doc.name !== "string" ||
      !doc.name.trim() ||
      typeof doc.price !== "string" ||
      !doc.price.trim() ||
      typeof doc.desc !== "string" ||
      typeof doc.buttonText !== "string" ||
      !Array.isArray(doc.features)
    ) {
      continue;
    }

    const features: PlanFeature[] = doc.features
      .filter(
        (f): f is Record<string, unknown> =>
          Boolean(f) &&
          typeof f === "object" &&
          typeof (f as Record<string, unknown>).text === "string" &&
          typeof (f as Record<string, unknown>).included === "boolean"
      )
      .map((f) => ({
        text: (f.text as string).trim(),
        included: f.included as boolean,
      }));

    if (features.length === 0) continue;

    validated.push({
      name: doc.name.trim(),
      badge: typeof doc.badge === "string" ? doc.badge.trim() : "",
      price: doc.price.trim(),
      annualPrice:
        typeof doc.annualPrice === "string" && doc.annualPrice.trim()
          ? doc.annualPrice.trim()
          : undefined,
      annualBillingNote:
        typeof doc.annualBillingNote === "string" && doc.annualBillingNote.trim()
          ? doc.annualBillingNote.trim()
          : undefined,
      period: typeof doc.period === "string" ? doc.period.trim() : "",
      desc: doc.desc.trim(),
      features,
      buttonText: doc.buttonText.trim(),
      link: sanitizePlanLink(doc.link),
      popular: Boolean(doc.popular),
    });
  }

  return validated.length > 0 ? validated : FALLBACK_PLANS;
}