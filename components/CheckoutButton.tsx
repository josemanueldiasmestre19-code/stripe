"use client";

import { useState } from "react";
import type { PackageId } from "@/lib/packages";

interface CheckoutButtonProps {
  packageId: PackageId;
  label: string;
  highlight?: boolean;
}

export function CheckoutButton({ packageId, label, highlight }: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId }),
      });

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Não foi possível iniciar o checkout.");
      }

      window.location.href = data.url as string;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro inesperado.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
          highlight
            ? "bg-brand-600 text-white hover:bg-brand-700"
            : "border border-slate-300 text-slate-900 hover:border-slate-400 hover:bg-slate-50"
        }`}
      >
        {loading ? "A abrir checkout…" : label}
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
