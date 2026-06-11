export const SUNARP_API_CONNECT_ID = "70574c7d9194834316a156b1d68fdb90";

export const SUNARP_TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_SUNARP_TURNSTILE_SITE_KEY ??
  "0x4AAAAAACFzt4Xn8T1Jg9ZS";

export const SUNARP_URLS = {
  captcha:
    "https://api-gateway.sunarp.gob.pe:9443/sunarp/multiservicios/multiservicio-captcha",
  consulta:
    "https://api-gateway.sunarp.gob.pe:9443/sunarp/multiservicios/multiservicio-consvehicular/consulta",
} as const;
