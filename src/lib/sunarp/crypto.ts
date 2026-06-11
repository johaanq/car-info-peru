import CryptoJS from "crypto-js";

const CRYPT_KEY_CAPTCHA = "!$5kVX5LqcGWQ%ZqV#4mX&rMbSf8Zg";

export function decryptSunarpCaptchaPayload(encrypted: string): string {
  return CryptoJS.AES.decrypt(encrypted, CRYPT_KEY_CAPTCHA).toString(
    CryptoJS.enc.Utf8,
  );
}

export function parseSunarpCaptchaResponse(encryptedResponse: string): {
  cod: number;
  mensaje?: string;
  model?: { img?: string; data?: string };
} {
  const plain = decryptSunarpCaptchaPayload(encryptedResponse);
  if (!plain) {
    throw new Error("No se pudo descifrar la respuesta de captcha SUNARP.");
  }
  return JSON.parse(plain) as {
    cod: number;
    mensaje?: string;
    model?: { img?: string; data?: string };
  };
}
