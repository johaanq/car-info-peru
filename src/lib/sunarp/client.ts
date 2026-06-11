import { SUNARP_API_CONNECT_ID, SUNARP_URLS } from "@/lib/sunarp/config";
import { parseSunarpCaptchaResponse } from "@/lib/sunarp/crypto";

interface SunarpConsultaPayload {
  numPlaca: string;
  regPubId: string | null;
  oficRegId: string | null;
  ipAddress: string;
  appVersion: string;
  dG9rZW4: string;
}

export interface SunarpVehicleModel {
  marca?: string;
  modelo?: string;
  color?: string;
  numMotor?: string;
  numSerie?: string;
  numVin?: string;
  estado?: string;
  desEstado?: string;
  anotaciones?: string;
  propietarios?: string | string[];
  msgAlertaRobo?: string;
  sedes?: Array<{ placa?: string; regPubId?: string; oficRegId?: string }>;
  [key: string]: unknown;
}

export interface SunarpConsultaResponse {
  cod: number;
  mensaje?: string;
  mensajeTxt?: string;
  model: SunarpVehicleModel | null;
}

async function sunarpPost<T>(
  url: string,
  body: unknown | null = null,
): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-ibm-client-id": SUNARP_API_CONNECT_ID,
    },
    body: body ? JSON.stringify(body) : null,
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`SUNARP ${response.status}: ${text || response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export async function initSunarpSession(): Promise<void> {
  const result = await sunarpPost<{ cmVzcG9uc2U?: string }>(
    `${SUNARP_URLS.captcha}/captcha/generar-crypt`,
  );

  if (!result.cmVzcG9uc2U) {
    throw new Error("SUNARP no devolvió sesión de captcha.");
  }

  const parsed = parseSunarpCaptchaResponse(result.cmVzcG9uc2U);
  if (parsed.cod !== 1) {
    throw new Error(parsed.mensaje ?? "No se pudo iniciar sesión SUNARP.");
  }
}

export async function fetchSunarpVehicle(
  placa: string,
  turnstileToken: string,
): Promise<SunarpConsultaResponse> {
  await initSunarpSession();

  const payload: SunarpConsultaPayload = {
    numPlaca: placa.trim().toUpperCase(),
    regPubId: null,
    oficRegId: null,
    ipAddress: "127.0.0.1",
    appVersion: "1.0",
    dG9rZW4: turnstileToken,
  };

  return sunarpPost<SunarpConsultaResponse>(
    `${SUNARP_URLS.consulta}/getDatosVehiculo`,
    payload,
  );
}
