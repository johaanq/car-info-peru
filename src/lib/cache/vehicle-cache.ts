import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type {
  CitvInfo,
  CirculacionInfo,
  SoatInfo,
  VehicleInfo,
} from "@/types/vehicle";

interface CachedPayload {
  cachedAt: string;
  vehiculo: VehicleInfo | null;
  soat: SoatInfo | null;
  citv: CitvInfo | null;
  circulacion: CirculacionInfo | null;
  errors: string[];
  source?: string;
}

const CACHE_DIR = path.join(process.cwd(), "data", "cache");

function getCacheFilePath(placa: string): string {
  return path.join(CACHE_DIR, `${placa}.json`);
}

function getTtlMs(): number {
  const hours = Number(process.env.CACHE_TTL_HOURS ?? "24");
  if (!Number.isFinite(hours) || hours <= 0) {
    return 24 * 60 * 60 * 1000;
  }
  return hours * 60 * 60 * 1000;
}

function isExpired(cachedAt: string): boolean {
  const cachedTime = new Date(cachedAt).getTime();
  if (Number.isNaN(cachedTime)) {
    return true;
  }
  return Date.now() - cachedTime > getTtlMs();
}

export async function getCachedVehicle(
  placa: string,
): Promise<CachedPayload | null> {
  try {
    const raw = await readFile(getCacheFilePath(placa), "utf-8");
    const cached = JSON.parse(raw) as CachedPayload;

    if (!cached.cachedAt || isExpired(cached.cachedAt)) {
      return null;
    }

    return {
      ...cached,
      citv: cached.citv ?? null,
      circulacion: cached.circulacion ?? null,
    };
  } catch {
    return null;
  }
}

export async function setCachedVehicle(
  placa: string,
  payload: Omit<CachedPayload, "cachedAt">,
): Promise<void> {
  await mkdir(CACHE_DIR, { recursive: true });

  const entry: CachedPayload = {
    ...payload,
    cachedAt: new Date().toISOString(),
  };

  await writeFile(getCacheFilePath(placa), JSON.stringify(entry, null, 2), "utf-8");
}
