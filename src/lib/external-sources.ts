import type { ExternalConsultation } from "@/types/vehicle";

export const EXTERNAL_CONSULTATIONS: ExternalConsultation[] = [
  {
    title: "Revisión técnica (CITV)",
    description:
      "Consulta vigencia, resultado de inspección y empresa certificadora en el portal oficial del MTC.",
    url: "https://rec.mtc.gob.pe/Citv/ArConsultaCitv",
    source: "MTC",
  },
  {
    title: "Estado de circulación",
    description:
      "Verifica si el vehículo está en circulación, datos del titular y anotaciones en SUNARP.",
    url: "https://consultavehicular.sunarp.gob.pe/",
    source: "SUNARP",
  },
  {
    title: "Reporte SOAT oficial",
    description:
      "Historial de pólizas SOAT/CAT y siniestralidad en los últimos 5 años (consulta gratuita SBS).",
    url: "https://servicios.sbs.gob.pe/reportesoat/",
    source: "SBS",
  },
];
