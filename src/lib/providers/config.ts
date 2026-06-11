export type VehicleDataProvider = "factiliza" | "sunarp" | "hybrid";

export function getVehicleDataProvider(): VehicleDataProvider {
  const value = process.env.VEHICLE_DATA_PROVIDER ?? "hybrid";
  if (value === "factiliza" || value === "sunarp" || value === "hybrid") {
    return value;
  }
  return "hybrid";
}

export function providerNeedsTurnstile(provider = getVehicleDataProvider()): boolean {
  return provider === "sunarp" || provider === "hybrid";
}
