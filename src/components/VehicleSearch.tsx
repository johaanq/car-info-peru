"use client";

import { useState } from "react";

import { LoadingCar } from "@/components/LoadingCar";
import { PlateSearchForm } from "@/components/PlateSearchForm";
import { VehicleResults } from "@/components/VehicleResults";
import { providerNeedsTurnstile } from "@/lib/providers/config";
import { normalizePlate } from "@/lib/validators/plate";
import type { VehicleQueryResult } from "@/types/vehicle";

const REQUIRES_TURNSTILE = providerNeedsTurnstile(
  (process.env.NEXT_PUBLIC_VEHICLE_DATA_PROVIDER as
    | "factiliza"
    | "sunarp"
    | "hybrid"
    | undefined) ?? "hybrid",
);

export function VehicleSearch() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VehicleQueryResult | null>(null);
  const [searchingPlate, setSearchingPlate] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  async function handleSearch(plate: string, turnstileToken?: string) {
    const normalized = normalizePlate(plate);

    setIsLoading(true);
    setError(null);
    setResult(null);
    setSearchingPlate(normalized);

    try {
      const url = `/api/vehiculo/${encodeURIComponent(plate.trim())}`;
      const response = await fetch(url, {
        method: REQUIRES_TURNSTILE ? "POST" : "GET",
        headers: REQUIRES_TURNSTILE
          ? { "Content-Type": "application/json" }
          : undefined,
        body: REQUIRES_TURNSTILE
          ? JSON.stringify({ turnstileToken })
          : undefined,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "No se pudo completar la consulta.");
        setTurnstileResetKey((key) => key + 1);
        return;
      }

      setResult(data as VehicleQueryResult);
      setTurnstileResetKey((key) => key + 1);
    } catch {
      setError("Error de conexión. Intenta nuevamente.");
      setTurnstileResetKey((key) => key + 1);
    } finally {
      setIsLoading(false);
      setSearchingPlate("");
    }
  }

  return (
    <div className="space-y-6">
      <PlateSearchForm
        onSearch={handleSearch}
        isLoading={isLoading}
        requiresTurnstile={REQUIRES_TURNSTILE}
        turnstileResetKey={turnstileResetKey}
      />

      {isLoading && <LoadingCar plate={searchingPlate} />}

      {error && (
        <p className="border-l-2 border-red-700 bg-red-50 px-3 py-2 text-sm text-red-900">
          {error}
        </p>
      )}

      {result && !isLoading && (
        <div className="animate-fade-in">
          <VehicleResults result={result} />
        </div>
      )}
    </div>
  );
}
