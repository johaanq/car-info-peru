import type { SoatInfo, VehicleInfo } from "@/types/vehicle";

const FACTILIZA_BASE_URL = "https://api.factiliza.com/v1";

interface FactilizaResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

async function factilizaFetch<T>(
  path: string,
  token: string,
): Promise<FactilizaResponse<T>> {
  const response = await fetch(`${FACTILIZA_BASE_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Factiliza respondió ${response.status}: ${body || response.statusText}`,
    );
  }

  return response.json() as Promise<FactilizaResponse<T>>;
}

export async function fetchVehicleInfo(
  placa: string,
  token: string,
): Promise<VehicleInfo | null> {
  const result = await factilizaFetch<{
    placa: string;
    marca?: string;
    modelo?: string;
    serie?: string;
    color?: string;
    motor?: string;
    vin?: string;
  }>(`/placa/info/${placa}`, token);

  if (!result.success || !result.data) {
    return null;
  }

  return {
    placa: result.data.placa,
    marca: result.data.marca,
    modelo: result.data.modelo,
    serie: result.data.serie,
    color: result.data.color,
    motor: result.data.motor,
    vin: result.data.vin,
  };
}

export async function fetchSoatInfo(
  placa: string,
  token: string,
): Promise<SoatInfo | null> {
  const result = await factilizaFetch<{
    placa: string;
    nombre_compania?: string;
    fecha_inicio?: string;
    fecha_fin?: string;
    estado?: string;
    numero_poliza?: string;
  }>(`/placa/soat/${placa}`, token);

  if (!result.success || !result.data) {
    return null;
  }

  return {
    placa: result.data.placa,
    nombre_compania: result.data.nombre_compania,
    fecha_inicio: result.data.fecha_inicio,
    fecha_fin: result.data.fecha_fin,
    estado: result.data.estado,
    numero_poliza: result.data.numero_poliza,
  };
}
