import type { AICompletionRequest, AICompletionResponse } from "./types";

export interface AIClientConfig {
  /** e.g. https://api.openai.com or your own proxy */
  baseUrl: string;
  /** Prefer server-only env vars; never expose private keys with NEXT_PUBLIC_ */
  apiKey?: string;
}

function buildUrl(baseUrl: string, path: string) {
  return `${baseUrl.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Minimal fetch wrapper for AI HTTP APIs. Adapt `path` and response parsing
 * to your provider (OpenAI, Anthropic, internal gateway, Vercel AI SDK route handlers, etc.).
 */
export function createAIClient(config: AIClientConfig) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (config.apiKey) {
    headers.Authorization = `Bearer ${config.apiKey}`;
  }

  return {
    async complete(
      body: AICompletionRequest,
      path = "/v1/chat/completions",
    ): Promise<AICompletionResponse> {
      const res = await fetch(buildUrl(config.baseUrl, path), {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        throw new Error(`AI request failed (${res.status}): ${detail || res.statusText}`);
      }
      return (await res.json()) as AICompletionResponse;
    },
  };
}

/**
 * Server-only factory. Set `AI_API_BASE_URL` (and optionally `AI_API_KEY`) before calling.
 */
export function getServerAIClient() {
  const baseUrl = process.env.AI_API_BASE_URL ?? "";
  if (!baseUrl) {
    throw new Error("Set AI_API_BASE_URL to enable server-side AI calls.");
  }
  return createAIClient({
    baseUrl,
    apiKey: process.env.AI_API_KEY,
  });
}
