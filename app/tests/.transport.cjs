var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/transport.ts
var transport_exports = {};
__export(transport_exports, {
  allowedURL: () => allowedURL,
  requestText: () => requestText
});
module.exports = __toCommonJS(transport_exports);
function allowedURL(raw, engine = false) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw Error("Enter a complete server URL.");
  }
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.username || url.password || url.protocol !== "https:" && !(engine && local && url.protocol === "http:")) throw Error(engine ? "Use HTTPS, or HTTP for a server on localhost." : "Use an HTTPS URL without embedded credentials.");
  url.hash = "";
  return url.href;
}
var serial = 0;
async function requestText(raw, options = {}) {
  const url = allowedURL(raw, options.engine);
  const native = globalThis.window?.webkit?.messageHandlers?.sourceRequest;
  if (native) return new Promise((resolve, reject) => {
    const id = `request-${++serial}`;
    const w = window;
    const pending = w.__komorebiRequests || (w.__komorebiRequests = {});
    const timer2 = setTimeout(() => {
      delete pending[id];
      reject(Error("The source took too long to respond. Try again."));
    }, 65e3);
    pending[id] = (body, error) => {
      clearTimeout(timer2);
      delete pending[id];
      error ? reject(Error(error)) : resolve(body);
    };
    w.__komorebiSourceReply = (id2, body, error) => pending[id2]?.(body, error);
    native.postMessage({ id, url, method: options.method || "GET", body: options.body || "", bodyBase64: options.bodyBase64 || "", contentType: options.contentType || "", engine: options.engine ? "true" : "false" });
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6e4);
  try {
    let body = options.body;
    if (options.bodyBase64) {
      const binary = atob(options.bodyBase64);
      body = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    }
    const response = await fetch(url, { method: options.method || "GET", body: options.method === "POST" ? body : void 0, headers: options.contentType ? { "Content-Type": options.contentType } : {}, signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) throw Error(response.status === 401 || response.status === 403 ? "This server requires authentication or additional permissions. This connection currently supports servers that grant this client access without a login." : `The source returned HTTP ${response.status}.`);
    const text = await response.text();
    if (text.length > 5e6) throw Error("Source responses must be smaller than 5 MB.");
    return text;
  } catch (e) {
    if (e.name === "AbortError") throw Error("The source took too long to respond. Try again.");
    if (e instanceof TypeError) throw Error("Could not reach the server. Check its address and that it is running. Browser previews also require cross-origin access.");
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  allowedURL,
  requestText
});
