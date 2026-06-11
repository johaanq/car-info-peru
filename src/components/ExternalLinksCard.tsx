import type { ExternalConsultation } from "@/types/vehicle";

interface ExternalLinksProps {
  consultations: ExternalConsultation[];
}

export function ExternalLinks({ consultations }: ExternalLinksProps) {
  return (
    <section className="border-t border-neutral-300 pt-6">
      <h3 className="text-sm font-semibold text-neutral-900">
        Portales oficiales
      </h3>
      <p className="mt-1 text-sm text-neutral-600">
        CITV y circulación solo están disponibles en los sitios del Estado, con
        captcha.
      </p>
      <ul className="mt-4 divide-y divide-neutral-200 border border-neutral-300">
        {consultations.map((item) => (
          <li key={item.url} className="px-4 py-3">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-900 underline underline-offset-2 hover:text-neutral-600"
            >
              {item.source} — {item.title}
            </a>
            <p className="mt-1 text-sm text-neutral-600">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
