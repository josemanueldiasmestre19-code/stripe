"use client";

import { useState } from "react";
import type { PackageId } from "@/lib/packages";
import { siteConfig } from "@/lib/site";

interface CheckoutButtonProps {
  packageId: PackageId;
  label: string;
  highlight?: boolean;
  paymentLink?: string;
}

export function CheckoutButton({ packageId, label, highlight, paymentLink }: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [notConfigured, setNotConfigured] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (paymentLink) {
    return (
      <a
        href={paymentLink}
        className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-colors ${
          highlight
            ? "bg-brand-600 text-white hover:bg-brand-700"
            : "border border-slate-300 text-slate-900 hover:border-slate-400 hover:bg-slate-50"
        }`}
      >
        {label}
      </a>
    );
  }

  async function handleClick() {
    setLoading(true);
    setError(null);
    setNotConfigured(false);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId }),
      });

      const data = await response.json();

      if (!response.ok || !data.url) {
        const msg: string = data.error ?? "";
        if (msg.includes("não estão configurados") || msg.includes("pagamentos")) {
          setNotConfigured(true);
          setLoading(false);
          return;
        }
        throw new Error(msg || "Não foi possível iniciar o checkout.");
      }

      window.location.href = data.url as string;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro inesperado.");
      setLoading(false);
    }
  }

  if (notConfigured) {
    return (
      <div className="space-y-2">
        <a
          href={`mailto:${siteConfig.email}?subject=Reserva%20de%20pacote&body=Olá%2C%20gostaria%20de%20reservar%20o%20pacote.`}
          className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-colors ${
            highlight
              ? "bg-brand-600 text-white hover:bg-brand-700"
              : "border border-slate-300 text-slate-900 hover:border-slate-400 hover:bg-slate-50"
          }`}
        >
          Reservar por email
        </a>
        <p className="text-center text-xs text-slate-400">
          Checkout online brevemente disponível
        </p>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
          highlight
            ? "bg-brand-600 text-white hover:bg-brand-700"
            : "border border-slate-300 text-slate-900 hover:border-slate-400 hover:bg-slate-50"
        }`}
      >
        {loading ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            A abrir checkout…
          </>
        ) : (
          label
        )}
      </button>
      {error && (
        <p className="mt-2 text-center text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}
