import { requireEnv, sleep } from "./util.js";

// The Higgsfield MCP tools available in chat (generate_image, balance, etc.)
// do NOT carry into a deployed Vercel route — this calls the REST API
// directly with a key/secret pair stored in Vercel env vars.
const BASE_URL = process.env.HIGGSFIELD_BASE_URL || "https://platform.higgsfield.ai";
// Confirm the exact Marketing Studio model slug in the Higgsfield dashboard
// (cloud.higgsfield.ai -> pick the "DTC Ads" / Marketing Studio model -> Docs
// tab shows its endpoint path) and set HIGGSFIELD_MODEL_ENDPOINT to override
// this default if it differs.
const MODEL_ENDPOINT = process.env.HIGGSFIELD_MODEL_ENDPOINT || "flux-pro/kontext/max/text-to-image";
const POLL_INTERVAL_MS = 3000;
const POLL_TIMEOUT_MS = 180000;

function authHeaders() {
  // HIGGSFIELD_API_KEY must be the "KEY_ID:KEY_SECRET" pair from the
  // Higgsfield dashboard, sent as `Authorization: Key KEY_ID:KEY_SECRET`.
  return {
    "Content-Type": "application/json",
    Authorization: `Key ${requireEnv("HIGGSFIELD_API_KEY")}`,
  };
}

async function submitJob({ prompt, aspectRatio, referenceImageUrl }) {
  const input = { prompt, aspect_ratio: aspectRatio };
  if (referenceImageUrl) {
    input.input_images = [{ type: "image_url", image_url: referenceImageUrl }];
  }

  const res = await fetch(`${BASE_URL}/${MODEL_ENDPOINT}`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ input }),
  });
  const data = await res.json();
  if (!res.ok || !data.request_id) {
    throw new Error(`Higgsfield submit failed (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.request_id;
}

async function pollJob(requestId) {
  const deadline = Date.now() + POLL_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const res = await fetch(`${BASE_URL}/requests/${requestId}/status`, {
      headers: authHeaders(),
    });
    const data = await res.json();
    if (data.status === "completed") return data;
    if (data.status === "failed" || data.status === "nsfw") {
      throw new Error(`Higgsfield job ${requestId} ${data.status}: ${data.error || "no details"}`);
    }
    await sleep(POLL_INTERVAL_MS);
  }
  throw new Error(`Higgsfield job ${requestId} timed out after ${POLL_TIMEOUT_MS}ms`);
}

export async function generateImage({ prompt, aspectRatio, referenceImageUrl }) {
  const requestId = await submitJob({ prompt, aspectRatio, referenceImageUrl });
  const result = await pollJob(requestId);
  const url = result.images?.[0]?.url;
  if (!url) {
    throw new Error(`Higgsfield job ${requestId} completed with no image URL`);
  }
  return url;
}
