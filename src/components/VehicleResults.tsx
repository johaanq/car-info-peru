import { DataRow, DataSection } from "@/components/InfoCard";
import { ExternalLinks } from "@/components/ExternalLinksCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { VehicleQueryResult } from "@/types/vehicle";

interface VehicleResultsProps {
  result: VehicleQueryResult;
}

function formatCachedAt(isoDate?: string): string | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleString("es-PE", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function VehicleResults({ result }: VehicleResultsProps) {
  const cachedLabel = formatCachedAt(result.cachedAt);
  const needsOfficialLinks = !result.citv && !result.circulacion;

  return (
    <div className="space-y-6 border-t border-neutral-300 pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-sm text-neutral-500">Placa</p>
          <p className="font-mono text-2xl font-semibold tracking-widest text-neutral-900">
            {result.placa}
          </p>
          {result.fromCache && cachedLabel && (
            <p className="mt-1 text-sm text-neutral-500">
              Desde caché · {cachedLabel}
            </p>
          )}
        </div>
        {result.soat?.estado && <StatusBadge status={result.soat.estado} />}
      </div>

      {result.errors.length > 0 && (
        <div className="border-l-2 border-amber-600 bg-amber-50 px-3 py-2 text-sm text-amber-950">
          <p className="font-medium">Avisos</p>
          <ul className="mt-1 list-disc pl-4">
            {result.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-6">
        <DataSection title="Vehículo">
          <tbody>
            {result.vehiculo ? (
              <>
                <DataRow label="Marca" value={result.vehiculo.marca} />
                <DataRow label="Modelo" value={result.vehiculo.modelo} />
                <DataRow label="Año" value={result.vehiculo.anio} />
                <DataRow label="Color" value={result.vehiculo.color} />
                <DataRow label="Serie" value={result.vehiculo.serie} />
                <DataRow label="Motor" value={result.vehiculo.motor} />
                <DataRow label="VIN" value={result.vehiculo.vin} />
              </>
            ) : (
              <tr>
                <td colSpan={2} className="py-2 text-sm text-neutral-500">
                  Sin datos del vehículo.
                </td>
              </tr>
            )}
          </tbody>
        </DataSection>

        <DataSection title="SOAT">
          <tbody>
            {result.soat ? (
              <>
                <DataRow label="Estado" value={result.soat.estado} />
                <DataRow label="Compañía" value={result.soat.nombre_compania} />
                <DataRow label="Desde" value={result.soat.fecha_inicio} />
                <DataRow label="Hasta" value={result.soat.fecha_fin} />
                <DataRow label="Póliza" value={result.soat.numero_poliza} />
              </>
            ) : (
              <tr>
                <td colSpan={2} className="py-2 text-sm text-neutral-500">
                  Sin datos de SOAT.
                </td>
              </tr>
            )}
          </tbody>
        </DataSection>

        {result.citv && (
          <DataSection title="Revisión técnica (CITV)">
            <tbody>
              <DataRow label="Estado" value={result.citv.estado} />
              <DataRow label="Desde" value={result.citv.vigente_desde} />
              <DataRow label="Hasta" value={result.citv.vigente_hasta} />
              <DataRow label="Resultado" value={result.citv.resultado} />
              <DataRow label="Empresa" value={result.citv.empresa} />
            </tbody>
          </DataSection>
        )}

        {result.circulacion && (
          <DataSection title="Circulación">
            <tbody>
              <DataRow label="Estado" value={result.circulacion.estado} />
              <DataRow label="Anotaciones" value={result.circulacion.anotaciones} />
            </tbody>
          </DataSection>
        )}
      </div>

      {needsOfficialLinks && (
        <ExternalLinks consultations={result.consultasExternas} />
      )}
    </div>
  );
}
