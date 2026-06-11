/**
 * Las fuentes oficiales (SUNARP, SBS, MTC) no publican APIs abiertas.
 * Sus portales usan reCAPTCHA / Cloudflare Turnstile y payloads cifrados.
 * Factiliza y similares automatizan eso con infraestructura propia (no es gratis ilimitado).
 *
 * Para integración directa haría falta: resolver captcha + mantener el cifrado del cliente SUNARP.
 */
export class GovernmentProviderUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GovernmentProviderUnavailableError";
  }
}

export async function fetchFromGovernmentSources(_placa: string): Promise<never> {
  throw new GovernmentProviderUnavailableError(
    "Consulta directa al Estado no disponible: SUNARP (Turnstile + cifrado), SBS (reCAPTCHA) y MTC (captcha). Usa FACTILIZA_API_TOKEN o enlaces oficiales.",
  );
}
