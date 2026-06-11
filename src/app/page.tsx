import { VehicleSearch } from "@/components/VehicleSearch";

const COVERAGE = [
  { label: "SOAT", detail: "Estado, vigencia y aseguradora (Factiliza o SBS)." },
  {
    label: "Vehículo",
    detail: "Marca, modelo, serie, motor y color (SUNARP oficial).",
  },
  {
    label: "Circulación",
    detail: "Estado registral y anotaciones (SUNARP oficial).",
  },
  {
    label: "CITV",
    detail: "Revisión técnica: enlace al portal MTC (sin API pública).",
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="border-b border-neutral-300 bg-white">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="font-[family-name:var(--font-outfit)] text-sm font-medium text-neutral-500">
              CarInfo Perú
            </p>
            <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-neutral-900">
              Consulta vehicular
            </h1>
          </div>
          <p className="hidden text-right text-sm text-neutral-500 sm:block">
            Consultas repetidas usan caché local
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:items-start">
          <section>
            <h2 className="font-[family-name:var(--font-outfit)] text-3xl font-semibold leading-tight text-neutral-900 sm:text-4xl">
              Consulta el estado de un vehículo por placa
            </h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-neutral-600">
              Consulta directa a SUNARP con captcha oficial (Turnstile). El SOAT
              puede venir de Factiliza si configuras token; CITV sigue en el
              portal del MTC.
            </p>

            <dl className="mt-8 divide-y divide-neutral-300 border-y border-neutral-300">
              {COVERAGE.map((item) => (
                <div key={item.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-sm font-medium text-neutral-900">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-neutral-600">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="border border-neutral-300 bg-white p-5 sm:p-6">
            <h3 className="font-[family-name:var(--font-outfit)] text-lg font-semibold text-neutral-900">
              Buscar placa
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              5 a 7 caracteres, sin guiones
            </p>
            <div className="mt-5">
              <VehicleSearch />
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-auto border-t border-neutral-300 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-4 text-sm text-neutral-500 sm:px-8">
          Información referencial. Fuentes oficiales: SBS, MTC, SUNARP.
        </div>
      </footer>
    </div>
  );
}
