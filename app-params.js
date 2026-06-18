const env = (typeof import.meta !== "undefined" && import.meta.env) || {};

const fallbackParams = {
  appId: env.VITE_BASE44_APP_ID || "",
  token: env.VITE_BASE44_TOKEN || "",
  functionsVersion: env.VITE_BASE44_FUNCTIONS_VERSION || "v1",
  appBaseUrl:
    env.VITE_BASE44_APP_BASE_URL ||
    (typeof window !== "undefined" ? window.location.origin : ""),
  serverUrl: env.VITE_BASE44_SERVER_URL || "",
};

export const appParams = fallbackParams;
