"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "../ui/AnimatedCounter";
import {
  Building2,
  Headphones,
  ShieldCheck,
  Receipt,
  MapPin,
} from "lucide-react";

type Live = { shops: number } | null;

const highlights = [
  {
    icon: Headphones,
    title: "Local Support",
    desc: "Talk directly to the people who build NexiaCore",
    iconStyle: "bg-amber-50 text-amber-600 ring-amber-100 dark:bg-amber-500/15 dark:text-amber-400 dark:ring-amber-500/20",
  },
  {
    icon: Receipt,
    title: "LKR Ready",
    desc: "Built for Sri Lankan billing and tax",
    iconStyle: "bg-emerald-50 text-emerald-600 ring-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/20",
  },
  {
    icon: ShieldCheck,
    title: "Secure Data",
    desc: "Your shop data stays private and protected",
    iconStyle: "bg-purple-50 text-purple-600 ring-purple-100 dark:bg-purple-500/15 dark:text-purple-400 dark:ring-purple-500/20",
  },
  {
    icon: MapPin,
    title: "Made in Sri Lanka",
    desc: "Designed for local businesses",
    iconStyle: "bg-rose-50 text-rose-600 ring-rose-100 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-500/20",
  },
];

export default function TrustBar({ live }: { live: Live }) {
  return (
    <section className="relative w-full py-16 md:py-20 bg-slate-50 dark:bg-slate-950 overflow-hidden border-b border-slate-100 dark:border-slate-800">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div
        className={`max-w-7xl mx-auto px-6 relative z-10 grid gap-6 ${
          live ? "lg:grid-cols-5" : "grid-cols-1"
        }`}
      >
        {/* LEFT: LIVE SHOP COUNT (hidden if backend is unreachable) */}
        {live && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-8 md:p-10 text-white shadow-2xl shadow-blue-900/20 ring-1 ring-white/10 flex flex-col justify-between min-h-[320px]"
          >
            {/* Glow effects */}
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl" />
            <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:28px_28px]" />

            {/* Top row */}
            <div className="relative flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <Building2 size={24} className="text-blue-300" />
              </div>
              <div className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1.5 ring-1 ring-emerald-400/30">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                  Live
                </span>
              </div>
            </div>

            {/* Count */}
            <div className="relative mt-10">
              <h3 className="text-7xl md:text-8xl font-black leading-none tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-blue-300">
                <AnimatedCounter value={live.shops} suffix="" />
              </h3>
              <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
                {live.shops === 1 ? "Registered Shop" : "Registered Shops"}
              </p>
              <p className="mt-2 text-sm text-slate-400 max-w-xs">
                Businesses running on NexiaCore across Sri Lanka.
              </p>
            </div>
          </motion.div>
        )}

        {/* RIGHT: TRUST HIGHLIGHTS */}
        <div
          className={`grid gap-5 ${
            live
              ? "lg:col-span-3 grid-cols-1 sm:grid-cols-2"
              : "grid-cols-2 md:grid-cols-4"
          }`}
        >
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                className="group relative rounded-3xl bg-white dark:bg-slate-800 p-7 ring-1 ring-slate-200/70 dark:ring-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-black/30 hover:ring-slate-300 dark:hover:ring-slate-500 flex flex-col justify-center"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-110 ${item.iconStyle}`}
                >
                  <Icon size={22} />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}