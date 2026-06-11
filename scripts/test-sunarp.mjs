import CryptoJS from "crypto-js";
import https from "node:https";

const API_CONNECT_ID = "70574c7d9194834316a156b1d68fdb90";

function post(url, body = null) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const payload = body ? JSON.stringify(body) : null;
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port,
        path: parsed.pathname,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-ibm-client-id": API_CONNECT_ID,
          ...(payload ? { "Content-Length": Buffer.byteLength(payload) } : {}),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => resolve({ status: res.statusCode, body: data }));
      },
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

// Step 1: generar captcha (like SUNARP web app on load)
await post(
  "https://api-gateway.sunarp.gob.pe:9443/sunarp/multiservicios/multiservicio-captcha/captcha/generar-crypt",
);
console.log("generar-crypt done");

// Step 2: consulta with fake turnstile
const consulta = await post(
  "https://api-gateway.sunarp.gob.pe:9443/sunarp/multiservicios/multiservicio-consvehicular/consulta/getDatosVehiculo",
  {
    numPlaca: "ABC123",
    regPubId: null,
    oficRegId: null,
    ipAddress: "127.0.0.1",
    appVersion: "1.0",
    dG9rZW4: "fake-token",
  },
);
console.log("consulta", consulta.status, consulta.body);
