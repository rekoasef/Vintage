"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/store/cart";
import { cn } from "@/lib/format";

export function Quantity({
  value,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-9" : "h-12";
  return (
    <div className={cn("inline-flex items-center border border-line", h)} role="group" aria-label={label}>
      <button
        type="button"
        aria-label="Restar uno"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={cn("grid place-items-center transition-colors hover:bg-sand disabled:opacity-35 disabled:hover:bg-transparent", size === "sm" ? "w-8" : "w-11", h)}
      >
        <Minus size={13} strokeWidth={1.5} />
      </button>
      <output aria-live="polite" className={cn("tabular text-center text-[13px]", size === "sm" ? "w-7" : "w-9")}>
        {value}
      </output>
      <button
        type="button"
        aria-label="Sumar uno"
        disabled={value >= MAX_QTY}
        onClick={() => onChange(value + 1)}
        className={cn("grid place-items-center transition-colors hover:bg-sand disabled:opacity-35 disabled:hover:bg-transparent", size === "sm" ? "w-8" : "w-11", h)}
      >
        <Plus size={13} strokeWidth={1.5} />
      </button>
    </div>
  );
}
