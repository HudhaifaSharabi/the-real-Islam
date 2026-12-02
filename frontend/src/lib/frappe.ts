/**
 * Server-only Headless Frappe API Client (Next.js BFF Layer).
 * Keeps Frappe API keys strictly on the server and enables Next.js ISR caching
 * for public storytelling pages while routing dynamic requests (CTA join requests,
 * auth, chat) securely to Frappe Desk.
 */

const FRAPPE_BASE_URL =
  process.env.FRAPPE_BASE_URL || "http://localhost:8000";
const FRAPPE_API_KEY = process.env.FRAPPE_API_KEY;
const FRAPPE_API_SECRET = process.env.FRAPPE_API_SECRET;

export interface FrappeRequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  revalidate?: number | false;
  tags?: string[];
}

export function isFrappeConfigured(): boolean {
  return Boolean(
    process.env.FRAPPE_BASE_URL && FRAPPE_API_KEY && FRAPPE_API_SECRET
  );
}

export async function frappeFetch<T>(
  endpoint: string,
  options: FrappeRequestOptions = {}
): Promise<T> {
  const { method = "GET", body, revalidate = 60, tags } = options;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (FRAPPE_API_KEY && FRAPPE_API_SECRET) {
    headers.Authorization = `token ${FRAPPE_API_KEY}:${FRAPPE_API_SECRET}`;
  }

  const url = `${FRAPPE_BASE_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    next:
      method === "GET"
        ? {
            revalidate: revalidate === false ? 0 : revalidate,
            tags,
          }
        : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Frappe API error (${response.status}): ${errorText}`);
  }

  return (await response.json()) as T;
}

export interface GroupJoinRequestPayload {
  displayName: string;
  email: string;
  topic: string;
  question?: string;
}

export async function submitGroupJoinRequest(
  payload: GroupJoinRequestPayload
): Promise<{ status: "submitted" | "demo"; referenceId: string }> {
  if (!isFrappeConfigured()) {
    // Graceful local development fallback before Frappe backend is connected
    return {
      status: "demo",
      referenceId: `TRI-DEMO-${Date.now().toString(36).toUpperCase()}`,
    };
  }

  const result = await frappeFetch<{ message: { name: string } }>(
    "/api/method/platform_core.api.join_requests.create",
    {
      method: "POST",
      body: {
        display_name: payload.displayName,
        email: payload.email,
        topic: payload.topic,
        question: payload.question ?? "",
      },
    }
  );

  return {
    status: "submitted",
    referenceId: result.message.name,
  };
}

export interface WaitlistPayload {
  email: string;
}

export async function submitWaitlistEntry(
  payload: WaitlistPayload
): Promise<{ status: "subscribed" | "demo" }> {
  if (!isFrappeConfigured()) {
    return { status: "demo" };
  }

  await frappeFetch("/api/method/platform_core.api.waitlist.subscribe", {
    method: "POST",
    body: {
      email: payload.email,
    },
  });

  return { status: "subscribed" };
}
