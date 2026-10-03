"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function LegalModal({ isOpen, onClose, policy }) {
  if (!policy) return null;

  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      {/* 
        p-0 and gap-0 remove default shadcn padding so our edge-to-edge header/footer works.
        [&>button] styles the default shadcn 'X' close button in the top right to match our dark theme.
      */}
      <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 p-0 gap-0 overflow-hidden !flex flex-col max-h-[85vh] [&>button]:text-slate-400 [&>button]:hover:text-white [&>button]:hover:bg-slate-800 [&>button]:rounded-full [&>button]:p-2 [&>button]:right-6 [&>button]:top-5">

  <DialogHeader className="px-6 py-5 border-b border-slate-800 bg-slate-900 text-left shrink-0">
          <DialogTitle className="text-xl font-bold text-white tracking-tight">
            {policy.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500 mt-1">
            Last Updated: {policy.lastUpdated}
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable Content Area - flex-1 takes the middle space, overflow-y-auto enables scrolling */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-6 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-700 [&::-webkit-scrollbar-thumb]:rounded-full">
          {policy.content}
        </div>

        {/* Footer - Shrink-0 keeps it fixed at the bottom */}
        <div className="shrink-0 px-6 py-5 border-t border-slate-800 flex justify-end bg-slate-900 z-10">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            I Understand
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}