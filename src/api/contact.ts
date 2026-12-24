/// <reference types="vite/client" />

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

export interface ApiResponse {
  success: boolean;
  message: string;
  errors: Record<string, string>;
}

const FALLBACK = 'Could not send your message. Please email me directly.';

export async function sendContactMessage(payload: ContactPayload): Promise<ApiResponse> {
  try {
    const res = await fetch(`${API_URL}/api/v1/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    const body = (await res.json()) as Partial<ApiResponse>;
    return {
      success: res.ok && body.success === true,
      message: body.message ?? FALLBACK,
      errors: body.errors ?? {},
    };
  } catch {
    return { success: false, message: FALLBACK, errors: {} };
  }
}
