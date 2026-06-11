export interface VehicleInfo {
  placa: string;
  marca?: string;
  modelo?: string;
  anio?: string;
  serie?: string;
  color?: string;
  motor?: string;
  vin?: string;
  titular?: string;
  sede?: string;
}

export interface SoatInfo {
  placa: string;
  nombre_compania?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
  estado?: string;
  numero_poliza?: string;
}

export interface CitvInfo {
  placa: string;
  estado?: string;
  vigente_desde?: string;
  vigente_hasta?: string;
  resultado?: string;
  empresa?: string;
  observaciones?: string;
}

export interface CirculacionInfo {
  placa: string;
  estado?: string;
  anotaciones?: string;
}

export interface ExternalConsultation {
  title: string;
  description: string;
  url: string;
  source: string;
}

export interface VehicleQueryResult {
  placa: string;
  vehiculo: VehicleInfo | null;
  soat: SoatInfo | null;
  citv: CitvInfo | null;
  circulacion: CirculacionInfo | null;
  consultasExternas: ExternalConsultation[];
  errors: string[];
  fromCache?: boolean;
  cachedAt?: string;
  source?: string;
}
