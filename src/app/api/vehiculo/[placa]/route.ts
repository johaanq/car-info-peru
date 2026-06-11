import { NextResponse } from "next/server";

import { getCachedVehicle, setCachedVehicle } from "@/lib/cache/vehicle-cache";
import { EXTERNAL_CONSULTATIONS } from "@/lib/external-sources";
import { fetchVehicleData } from "@/lib/providers";
import {
  getVehicleDataProvider,
  providerNeedsTurnstile,
} from "@/lib/providers/config";
import { isValidPlate, normalizePlate } from "@/lib/validators/plate";
import type { VehicleQueryResult } from "@/types/vehicle";

function buildResult(
  placa: string,
  data: Awaited<ReturnType<typeof fetchVehicleData>>,
  fromCache: boolean,
  cachedAt?: string,
): VehicleQueryResult {
  return {
    placa,
    vehiculo: data.vehiculo,
    soat: data.soat,
    citv: data.citv,
    circulacion: data.circulacion,
    consultasExternas: EXTERNAL_CONSULTATIONS,
    errors: data.errors,
    fromCache,
    cachedAt,
    source: data.source,
  };
}

async function resolveVehicleQuery(
  placa: string,
  turnstileToken?: string,
): Promise<NextResponse> {
  const cached = await getCachedVehicle(placa);

  if (cached) {
    return NextResponse.json(
      buildResult(
        placa,
        {
          vehiculo: cached.vehiculo,
          soat: cached.soat,
          citv: cached.citv,
          circulacion: cached.circulacion,
          errors: cached.errors,
          source: cached.source ?? "cache",
        },
        true,
        cached.cachedAt,
      ),
    );
  }

  const provider = getVehicleDataProvider();

  if (providerNeedsTurnstile(provider) && !turnstileToken) {
    return NextResponse.json(
      {
        error:
          "Completa la verificación Turnstile (captcha oficial SUNARP) antes de consultar.",
      },
      { status: 400 },
    );
  }

  const data = await fetchVehicleData(placa, { turnstileToken });

  if (
    !data.vehiculo &&
    !data.soat &&
    !data.citv &&
    !data.circulacion &&
    data.errors.some((e) => e.includes("FACTILIZA_API_TOKEN"))
  ) {
    return NextResponse.json({ error: data.errors[0] }, { status: 503 });
  }

  if (data.vehiculo || data.soat || data.citv || data.circulacion) {
    await setCachedVehicle(placa, data);
  }

  return NextResponse.json(buildResult(placa, data, false));
}

async function parsePlate(
  rawPlate: string,
): Promise<{ placa: string } | NextResponse> {
  const placa = normalizePlate(rawPlate);

  if (!isValidPlate(placa)) {
    return NextResponse.json(
      { error: "Placa inválida. Usa entre 5 y 7 caracteres alfanuméricos." },
      { status: 400 },
    );
  }

  return { placa };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ placa: string }> },
) {
  const { placa: rawPlate } = await params;
  const parsed = await parsePlate(rawPlate);

  if (parsed instanceof NextResponse) {
    return parsed;
  }

  const provider = getVehicleDataProvider();

  if (providerNeedsTurnstile(provider)) {
    const cached = await getCachedVehicle(parsed.placa);
    if (cached) {
      return resolveVehicleQuery(parsed.placa);
    }

    return NextResponse.json(
      {
        error:
          "Usa POST con turnstileToken para consultar con fuentes oficiales (SUNARP).",
      },
      { status: 405 },
    );
  }

  return resolveVehicleQuery(parsed.placa);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ placa: string }> },
) {
  const { placa: rawPlate } = await params;
  const parsed = await parsePlate(rawPlate);

  if (parsed instanceof NextResponse) {
    return parsed;
  }

  let turnstileToken: string | undefined;

  try {
    const body = (await request.json()) as { turnstileToken?: string };
    turnstileToken = body.turnstileToken?.trim();
  } catch {
    turnstileToken = undefined;
  }

  return resolveVehicleQuery(parsed.placa, turnstileToken);
}
