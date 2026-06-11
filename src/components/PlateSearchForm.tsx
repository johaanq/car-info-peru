"use client";

import { FormEvent, useState } from "react";

import { TurnstileCaptcha } from "@/components/TurnstileCaptcha";

interface PlateSearchFormProps {
  onSearch: (plate: string, turnstileToken?: string) => void;
  isLoading: boolean;
  requiresTurnstile?: boolean;
  turnstileResetKey?: number;
}

export function PlateSearchForm({
  onSearch,
  isLoading,
  requiresTurnstile = false,
  turnstileResetKey = 0,
}: PlateSearchFormProps) {
  const [plate, setPlate] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(plate, turnstileToken ?? undefined);
  }

  const canSubmit =
    plate.trim().length >= 5 && (!requiresTurnstile || Boolean(turnstileToken));

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <label
        htmlFor="placa"
        className="mb-1.5 block text-sm font-medium text-neutral-800"
      >
        Número de placa
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <input
          id="placa"
          type="text"
          value={plate}
          onChange={(event) => setPlate(event.target.value.toUpperCase())}
          placeholder="ABC123"
          maxLength={7}
          autoComplete="off"
          spellCheck={false}
          className="min-h-11 flex-1 border border-neutral-400 bg-neutral-50 px-3 font-mono text-2xl tracking-[0.18em] text-neutral-900 uppercase outline-none focus:border-neutral-800 focus:bg-white"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !canSubmit}
          className="min-h-11 border border-neutral-900 bg-neutral-900 px-5 text-sm font-medium text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-300"
        >
          Consultar
        </button>
      </div>
      {requiresTurnstile && (
        <div className="mt-4">
          <p className="mb-2 text-xs text-neutral-600">
            Verificación oficial SUNARP (Cloudflare Turnstile)
          </p>
          <TurnstileCaptcha
            resetKey={turnstileResetKey}
            onVerify={setTurnstileToken}
            onExpire={() => setTurnstileToken(null)}
            onError={() => setTurnstileToken(null)}
          />
        </div>
      )}
      <p className="mt-2 text-xs text-neutral-500">Ejemplo: ABC123, F3H792</p>
    </form>
  );
}
