import { fetchSunarpVehicle } from "@/lib/sunarp/client";
import type {
  CirculacionInfo,
  VehicleInfo,
} from "@/types/vehicle";

function normalizePropietarios(value: unknown): string | undefined {
  if (Array.isArray(value)) {
    return value.join(", ");
  }
  if (typeof value === "string") {
    return value;
  }
  return undefined;
}

export async function fetchSunarpVehicleData(
  placa: string,
  turnstileToken: string,
): Promise<{
  vehiculo: VehicleInfo | null;
  circulacion: CirculacionInfo | null;
  errors: string[];
}> {
  const errors: string[] = [];

  const response = await fetchSunarpVehicle(placa, turnstileToken);

  if (response.cod !== 1 || !response.model) {
    errors.push(
      response.mensajeTxt ??
        response.mensaje ??
        "SUNARP no devolvió datos para esta placa.",
    );
    return { vehiculo: null, circulacion: null, errors };
  }

  const model = response.model;
  const estado =
    (typeof model.estado === "string" && model.estado) ||
    (typeof model.desEstado === "string" && model.desEstado) ||
    undefined;

  const vehiculo: VehicleInfo = {
    placa,
    marca: typeof model.marca === "string" ? model.marca : undefined,
    modelo: typeof model.modelo === "string" ? model.modelo : undefined,
    color: typeof model.color === "string" ? model.color : undefined,
    motor:
      typeof model.numMotor === "string"
        ? model.numMotor
        : typeof model.motor === "string"
          ? model.motor
          : undefined,
    serie:
      typeof model.numSerie === "string"
        ? model.numSerie
        : typeof model.serie === "string"
          ? model.serie
          : undefined,
    vin:
      typeof model.numVin === "string"
        ? model.numVin
        : typeof model.vin === "string"
          ? model.vin
          : undefined,
    titular: normalizePropietarios(model.propietarios),
  };

  const circulacion: CirculacionInfo = {
    placa,
    estado,
    anotaciones:
      typeof model.anotaciones === "string"
        ? model.anotaciones
        : model.msgAlertaRobo,
  };

  return { vehiculo, circulacion, errors };
}
