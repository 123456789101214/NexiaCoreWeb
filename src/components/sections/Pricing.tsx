"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  FALLBACK_PLANS,
  isExternalLink,
  parsePlansPayload,
  sanitizePlanLink,
  type Plan,
} from "@/data/pricing";

type PlanKey = "free" | "starter" | "pro" | "enterprise";
type ComparisonValue = string | boolean;

interface ComparisonFeature {
  name: string;
  values: Record<PlanKey, ComparisonValue>;
}

const PLAN_COLUMNS: { key: PlanKey; label: string }[] = [
  { key: "free", label: "Free" },
  { key: "starter", label: "Starter" },
  { key: "pro", label: "Pro" },
  { key: "enterprise", label: "Enterprise" },
];

const PLAN_KEY_MAP: Record<string, PlanKey> = {
  free: "free",
  starter: "starter",
  pro: "pro",
  enterprise: "enterprise",
};

const getPlanKey = (planName: string): PlanKey | null => {
  return PLAN_KEY_MAP[planName.trim().toLowerCase()] ?? null;
};

const COMPARISON_FEATURES: ComparisonFeature[] = [
  { name: "Products", values: { free: "Up to 500", starter: "Up to 2,000", pro: "Up to 5,000", enterprise: "Unlimited" } },
  { name: "Staff accounts, besides the owner", values: { free: "2", starter: "3", pro: "10", enterprise: "Unlimited" } },
  { name: "Billing with barcode scanning", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Item and bill discounts", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Split payment: cash, card and credit on one bill", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Hold a bill and finish it later", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Returns, with refund and stock update", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Receipts to print, save as PDF or share", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Suppliers, purchases (GRN) and supplier payments", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Stock count and stock history", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Barcode label printing", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "VAT bills, tax invoices and VAT report", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Different access for owner, admin, manager and cashier", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Today's sales and stock totals", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Android app", values: { free: true, starter: true, pro: true, enterprise: true } },
  { name: "Customer credit (Naya Potha)", values: { free: "Up to 10 customers", starter: "Unlimited", pro: "Unlimited", enterprise: "Unlimited" } },
  { name: "Sell without internet", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Daily cash count for each cashier", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Excel product import", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Sales reports with profit, bill history and export", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Sales charts", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Expiry alerts with one-click discounts", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Low stock list", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Your own online store with delivery and pickup orders", values: { free: false, starter: true, pro: true, enterprise: true } },
  { name: "Shop setup and product import by our team", values: { free: false, starter: false, pro: false, enterprise: true } },
  { name: "Staff training", values: { free: false, starter: false, pro: false, enterprise: true } },
  { name: "Support", values: { free: "Email & WhatsApp", starter: "Email & WhatsApp", pro: "Priority", enterprise: "Direct WhatsApp" } },
];

function resolvePlansEndpoint(): string | null {
  const rawBase = process.env.NEXT_PUBLIC_API_URL?.trim() || "";
  if (!rawBase) return null;

  const cleanBase = rawBase.replace(/\/+$/, "");
  return cleanBase.endsWith("/api")
    ? `${cleanBase}/plans`
    : `${cleanBase}/api/plans`;
}

export default function Pricing() {
  const [plans, setPlans] = useState<Plan[]>(FALLBACK_PLANS);
  const [isAnnual, setIsAnnual] = useState(false);

  useEffect(() => {
    const endpoint = resolvePlansEndpoint();
    if (!endpoint) return;

    let isMounted = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    (async () => {
      try {
        const res = await fetch(endpoint, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!res.ok) return;

        const payload: unknown = await res.json();
        if (isMounted) {
          setPlans(parsePlansPayload(payload));
        }
      } catch {
        // Keep FALLBACK_PLANS silently on timeout, abort, or network failure
      } finally {
        clearTimeout(timeoutId);
      }
    })();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  // Auto-hide billing toggle until at least one DB plan defines annualPrice
  const hasAnnualPricing = plans.some((plan) => Boolean(plan.annualPrice?.trim()));
  const showAnnual = hasAnnualPricing && isAnnual;

  const getDisplayPrice = (plan: Plan): string => {
    if (showAnnual && plan.annualPrice?.trim()) {
      return plan.annualPrice;
    }
    return plan.price;
  };

  // Helper to render correct icon based on plan name
  const renderPlanIcon = (planName: string) => {
    const key = planName.trim().toLowerCase();

    if (key === "free") {
      return <svg viewBox="0 0 24 24" fill="none" className="w-[26px] h-[26px] stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>;
    }
    if (key === "starter") {
      return <svg viewBox="0 0 24 24" fill="none" className="w-[26px] h-[26px] stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></svg>;
    }
    if (key === "pro") {
      return <svg viewBox="0 0 24 24" fill="none" className="w-[26px] h-[26px] stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 2.9 6.6L22 9.3l-5 4.9 1.2 7.1L12 17.8l-6.2 3.5L7 14.2 2 9.3l7.1-.7L12 2Z"/></svg>;
    }
    return <svg viewBox="0 0 24 24" fill="none" className="w-[26px] h-[26px] stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 9h6v6H9z"/></svg>;
  };

  const CheckMark = () => (
    <motion.span 
      initial={{ scale: 0.4, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-600/10 dark:bg-blue-400/15"
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 stroke-blue-600 dark:stroke-blue-400 stroke-[3px]" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
    </motion.span>
  );

  const renderCellValue = (val: ComparisonValue | undefined, compact = false) => {
  if (val === undefined) {
    return <span className="text-slate-400 opacity-40">—</span>;
  }
  if (typeof val === "boolean") {
    if (!val) return <span className="text-slate-400 opacity-40">—</span>;
    return compact ? (
      <span className="font-bold text-blue-600 dark:text-blue-400" aria-label="Included">✓</span>
    ) : (
      <CheckMark />
    );
  }
  return <span className="font-medium text-slate-700 dark:text-slate-200">{val}</span>;
};
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 py-24 md:py-32 isolate" id="pricing">
      {/* Background Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ x: [0, 40, 0], y: [0, 60, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-120px] left-[-80px] w-[420px] h-[420px] rounded-full bg-teal-600 opacity-10 blur-[60px] will-change-transform"
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[60px] right-[-100px] w-[360px] h-[360px] rounded-full bg-blue-400 opacity-10 blur-[60px] will-change-transform"
        />
        <motion.div 
          animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-100px] left-[38%] w-[300px] h-[300px] rounded-full bg-blue-600 opacity-[0.12] blur-[60px] will-change-transform"
        />
      </div>

      <div className="container relative z-10 px-6 mx-auto max-w-[1280px]">
        {/* Header */}
        <div className={`max-w-[560px] mx-auto text-center ${hasAnnualPricing ? "mb-10" : "mb-14"}`}>
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="inline-block px-4 py-1.5 mb-4 text-[13px] font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400 bg-blue-600/10 dark:bg-blue-400/15 rounded-full"
          >
            Pricing
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.1 }}
            className="mb-3 text-[clamp(28px,4.5vw,42px)] font-extrabold leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-slate-900 to-blue-600 dark:from-white dark:to-blue-400"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.2 }}
            className="text-base leading-relaxed text-slate-500 dark:text-slate-400"
          >
            Built specifically for Sri Lankan retail. Pick a plan that scales with your business.
          </motion.p>
        </div>

        {/* Toggle — auto-hides until at least one DB plan defines annualPrice */}
        {hasAnnualPricing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <span className={`text-[15px] font-semibold transition-colors duration-300 ${!isAnnual ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              aria-label="Toggle annual billing"
              onClick={() => setIsAnnual((prev) => !prev)}
              className="relative flex-shrink-0 w-[54px] h-[30px] p-0 rounded-full outline-none cursor-pointer bg-gradient-to-br from-blue-500 to-teal-600 shadow-inner"
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-[3px] left-[3px] w-[24px] h-[24px] bg-white rounded-full shadow-md"
                style={{ x: isAnnual ? 24 : 0 }}
              />
            </button>
            <span className={`text-[15px] font-semibold transition-colors duration-300 ${isAnnual ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>
              Annual
            </span>
            <motion.span
              key={isAnnual ? "pulse" : "static"}
              initial={{ scale: 1 }}
              animate={isAnnual ? { scale: [1, 1.12, 1] } : {}}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="px-3 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-600/10 dark:bg-blue-400/15 rounded-full"
            >
              Save 20%
            </motion.span>
          </motion.div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7 max-w-[420px] md:max-w-[780px] xl:max-w-none mx-auto [perspective:1500px]">
          {plans.map((plan, i) => {
            const displayPrice = getDisplayPrice(plan);
            const safeHref = sanitizePlanLink(plan.link);
            const external = isExternalLink(safeHref);
            const isAnchor = safeHref.startsWith("#");
            const isContactCta =
              isAnchor || plan.name.trim().toLowerCase() === "enterprise";

            const ctaClassName = `block text-center relative w-full py-3.5 px-5 rounded-2xl text-[15px] font-bold tracking-wide overflow-hidden transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
              plan.popular
                ? "bg-white text-blue-600 shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_14px_30px_rgba(0,0,0,0.25)]"
                : isContactCta
                  ? "bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-blue-600 dark:text-blue-300 hover:bg-slate-100 dark:hover:bg-slate-600"
                  : "bg-gradient-to-br from-blue-500 to-teal-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.3)] hover:shadow-[0_14px_30px_rgba(37,99,235,0.4)]"
            }`;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.08 * i, duration: 0.5 }}
                className="h-full"
              >
                <TiltCard
                  isPopular={plan.popular}
                  className={`h-full flex flex-col ${
                    plan.popular
                      ? "bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 xl:-translate-y-3 xl:scale-[1.03] shadow-[0_25px_60px_-12px_rgba(37,99,235,0.55)]"
                      : "dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute top-[-13px] left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-950 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full shadow-[0_8px_20px_rgba(245,158,11,0.4)]">
                      {plan.badge}
                    </div>
                  )}

                  <div
                    className={`flex items-center justify-center w-[52px] h-[52px] mb-5 rounded-xl shadow-lg ${
                      plan.popular
                        ? "bg-white/15 shadow-none text-white"
                        : "bg-gradient-to-br from-blue-500 to-teal-600 text-white"
                    }`}
                  >
                    {renderPlanIcon(plan.name)}
                  </div>

                  <h3 className={`text-xl font-extrabold mb-2 ${plan.popular ? "text-white" : "text-slate-900 dark:text-white"}`}>{plan.name}</h3>
                  <p
                    className={`text-sm leading-relaxed mb-5 min-h-[42px] ${
                      plan.popular ? "text-white/80" : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <div className="mb-6">
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                      <span className="text-[28px] lg:text-[30px] font-extrabold tracking-tight leading-tight">
                        {displayPrice}
                      </span>
                      {plan.period && (
                        <span
                          className={`text-sm font-semibold ${
                            plan.popular ? "text-white/70" : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {plan.period}
                        </span>
                      )}
                    </div>
                    {showAnnual && plan.annualBillingNote && (
                      <p
                        className={`mt-1 text-xs font-medium ${
                          plan.popular ? "text-white/75" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {plan.annualBillingNote}
                      </p>
                    )}
                  </div>

                  {/* Feature List */}
                  <ul className="flex-1 space-y-3 mb-8 pointer-events-none">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={`${plan.name}-${idx}`}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.08 + idx * 0.04 }}
                        className={`flex items-start gap-2.5 text-[14px] font-medium ${
                          !feature.included
                            ? plan.popular
                              ? "text-white/60"
                              : "text-slate-500 dark:text-slate-400"
                            : plan.popular
                              ? "text-white/95"
                              : "text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        <span
                          className={`flex-shrink-0 flex items-center justify-center w-[19px] h-[19px] rounded-full mt-0.5 ${
                            !feature.included
                              ? plan.popular
                                ? "bg-white/10"
                                : "bg-slate-200/50 dark:bg-slate-700"
                              : plan.popular
                                ? "bg-white/20"
                                : "bg-green-500/15"
                          }`}
                        >
                          {feature.included ? (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              className={`w-[11px] h-[11px] stroke-[3px] ${
                                plan.popular ? "stroke-white" : "stroke-green-500"
                              }`}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              className={`w-[9px] h-[9px] stroke-[3px] ${
                                plan.popular ? "stroke-white/50" : "stroke-slate-400"
                              }`}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                          )}
                        </span>
                        {feature.text}
                      </motion.li>
                    ))}
                  </ul>

                  {external ? (
                    <a
                      href={safeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={ctaClassName}
                    >
                      {plan.buttonText}
                    </a>
                  ) : isAnchor ? (
                    <a href={safeHref} className={ctaClassName}>
                      {plan.buttonText}
                    </a>
                  ) : (
                    <Link href={safeHref} className={ctaClassName}>
                      {plan.buttonText}
                    </Link>
                  )}
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
</div>
      {/* Comparison Table */}
<div className="container relative z-10 px-6 mx-auto max-w-[1280px] pt-20 mt-10">
  <div className="max-w-[520px] mx-auto text-center mb-10">
    <h3 className="text-[clamp(22px,3.5vw,30px)] font-extrabold text-slate-900 dark:text-white mb-2">
      Compare every feature
    </h3>
    <p className="text-[15px] text-slate-500 dark:text-slate-400">
      A detailed look at what&apos;s included to run your shop.
    </p>
  </div>

  {/* Desktop Table */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    className="hidden md:block w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[24px] overflow-x-auto shadow-[0_8px_30px_rgba(37,99,235,0.08)]"
  >
    <table className="w-full text-left text-[14.5px] border-collapse">
      <thead>
        <tr>
          <th className="sticky top-0 bg-gradient-to-br from-blue-600 to-teal-600 text-white font-bold p-[18px_20px]">
            Feature
          </th>
          {PLAN_COLUMNS.map((col) => (
            <th
              key={col.key}
              className="sticky top-0 bg-gradient-to-br from-blue-600 to-teal-600 text-white font-bold p-[18px_20px] text-center"
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {COMPARISON_FEATURES.map((feat) => (
          <tr
            key={feat.name}
            className="transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800 group border-b border-slate-200 dark:border-slate-700 last:border-0"
          >
            <td className="p-[15px_20px] font-semibold text-slate-900 dark:text-white">
              {feat.name}
            </td>
            {PLAN_COLUMNS.map((col) => (
              <td
                key={col.key}
                className="p-[15px_20px] text-center text-slate-700 dark:text-slate-200"
              >
                {renderCellValue(feat.values[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </motion.div>

  {/* Mobile Accordion */}
  <div className="flex flex-col gap-3.5 md:hidden">
    {plans.map((plan) => {
      const planKey = getPlanKey(plan.name);

      return (
        <motion.details
          key={plan.name}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[16px] overflow-hidden shadow-[0_8px_30px_rgba(37,99,235,0.08)]"
          open={plan.popular}
        >
          <summary className="flex items-center justify-between p-[18px_20px] cursor-pointer list-none font-bold text-[15.5px] text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
            <span>{plan.name}</span>
            <div className="flex items-center gap-3">
              <span className="text-[14px] font-extrabold text-blue-600 dark:text-blue-400">
                {getDisplayPrice(plan)}
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-[18px] h-[18px] stroke-slate-500 dark:stroke-slate-400 transition-transform duration-300 group-open:rotate-180"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </summary>

          <div className="p-[0_20px_18px]">
            {planKey ? (
              COMPARISON_FEATURES.map((feat) => (
                <div
                  key={feat.name}
                  className="flex items-center justify-between gap-4 py-2.5 border-t border-slate-100 dark:border-slate-800 text-[14px] text-slate-700 dark:text-slate-200 first:border-0"
                >
                  <span className="font-medium">{feat.name}</span>
                  <span className="text-right shrink-0">
                    {renderCellValue(feat.values[planKey], true)}
                  </span>
                </div>
              ))
            ) : (
              /* Fallback: if a brand-new plan is added in MongoDB later,
                 render its own DB feature list instead of wrong tier data */
              plan.features.map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 py-2.5 border-t border-slate-100 dark:border-slate-800 text-[14px] text-slate-700 dark:text-slate-200 first:border-0"
                >
                  <span className="font-medium">{f.text}</span>
                  <span className="text-right shrink-0">
                    {renderCellValue(f.included, true)}
                  </span>
                </div>
              ))
            )}
          </div>
        </motion.details>
      );
    })}
  </div>
</div>
    </section>
  );
}