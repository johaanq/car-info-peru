import { fetchSoatInfo, fetchVehicleInfo } from "@/lib/providers/factiliza";
import { getVehicleDataProvider } from "@/lib/providers/config";
import { fetchSunarpVehicleData } from "@/lib/providers/sunarp";
import type {
  CitvInfo,
  CirculacionInfo,
  SoatInfo,
  VehicleInfo,
} from "@/types/vehicle";

export interface ProviderFetchResult {
  vehiculo: VehicleInfo | null;
  soat: SoatInfo | null;
  citv: CitvInfo | null;
  circulacion: CirculacionInfo | null;
  errors: string[];
  source: string;
}

export interface FetchVehicleOptions {
  turnstileToken?: string;
}

async function fetchFactilizaPart(
  placa: string,
  errors: string[],
): Promise<{ vehiculo: VehicleInfo | null; soat: SoatInfo | null }> {
  const token = process.env.FACTILIZA_API_TOKEN;
  if (!token) {
    return { vehiculo: null, soat: null };
  }

  let vehiculo: VehicleInfo | null = null;
  let soat: SoatInfo | null = null;

  const [vehicleResult, soatResult] = await Promise.allSettled([
    fetchVehicleInfo(placa, token),
    fetchSoatInfo(placa, token),
  ]);

  if (vehicleResult.status === "fulfilled") {
    vehiculo = vehicleResult.value;
    if (!vehiculo) errors.push("Factiliza: sin datos del vehículo.");
  } else {
    errors.push(`Factiliza vehículo: ${vehicleResult.reason?.message ?? "Error"}`);
  }

  if (soatResult.status === "fulfilled") {
    soat = soatResult.value;
    if (!soat) errors.push("Factiliza: sin datos de SOAT.");
  } else {
    errors.push(`Factiliza SOAT: ${soatResult.reason?.message ?? "Error"}`);
  }

  return { vehiculo, soat };
}

export async function fetchVehicleData(
  placa: string,
  options: FetchVehicleOptions = {},
): Promise<ProviderFetchResult> {
  const provider = getVehicleDataProvider();
  const errors: string[] = [];
  let vehiculo: VehicleInfo | null = null;
  let soat: SoatInfo | null = null;
  let circulacion: CirculacionInfo | null = null;
  const sources: string[] = [];

  const useSunarp = provider === "sunarp" || provider === "hybrid";
  const useFactiliza = provider === "factiliza" || provider === "hybrid";

  if (useSunarp) {
    if (!options.turnstileToken) {
      errors.push(
        "Completa la verificación Turnstile (captcha oficial SUNARP) antes de consultar.",
      );
    } else {
      try {
        const sunarp = await fetchSunarpVehicleData(
          placa,
          options.turnstileToken,
        );
        vehiculo = sunarp.vehiculo ?? vehiculo;
        circulacion = sunarp.circulacion;
        errors.push(...sunarp.errors);
        if (sunarp.vehiculo || sunarp.circulacion) {
          sources.push("sunarp");
        }
      } catch (error) {
        errors.push(
          `SUNARP: ${error instanceof Error ? error.message : "Error desconocido"}`,
        );
      }
    }
  }

  if (useFactiliza) {
    if (!process.env.FACTILIZA_API_TOKEN) {
      if (provider === "factiliza") {
        errors.push("Configura FACTILIZA_API_TOKEN en .env.");
      }
    } else {
      const factiliza = await fetchFactilizaPart(placa, errors);
      if (provider === "factiliza") {
        vehiculo = factiliza.vehiculo;
      }
      soat = factiliza.soat;
      if (factiliza.vehiculo || factiliza.soat) {
        sources.push("factiliza");
      }
    }
  }

  if (sources.length === 0 && errors.length === 0) {
    errors.push("No hay proveedores configurados para consultar.");
  }

  return {
    vehiculo,
    soat,
    citv: null,
    circulacion,
    errors,
    source: sources.join("+") || "none",
  };
}
