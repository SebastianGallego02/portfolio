"use client";

import { ArrowDown } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { ArchitectureStep } from "@/types";

interface ArchitectureFlowProps {
  steps: ArchitectureStep[];
  /** Accessible name for the list, e.g. "Grocery List architecture, step by step". */
  label: string;
}

/** Vertical box-and-arrow diagram of how a request moves through the system. */
export function ArchitectureFlow({ steps, label }: ArchitectureFlowProps) {
  const { pick } = useI18n();

  return (
    <ol aria-label={label} className="flex flex-col items-stretch">
      {steps.map((step, index) => (
        <li key={step.name} className="flex flex-col items-center">
          <div className="w-full rounded-lg border border-purple-500/30 bg-purple-950/30 px-4 py-3 text-center shadow-[0_0_24px_rgba(147,51,234,0.08)]">
            <p className="font-display text-sm tracking-wider text-purple-200">{step.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-gray-400">{pick(step.detail)}</p>
          </div>
          {index < steps.length - 1 && (
            <div className="flex items-center gap-2 py-1.5 text-purple-400/80">
              <ArrowDown size={18} aria-hidden="true" />
              {step.via && (
                <span className="text-[11px] uppercase tracking-wider text-purple-300/70">{pick(step.via)}</span>
              )}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
