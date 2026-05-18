export interface AIChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AICompletionRequest {
  messages: AIChatMessage[];
  model?: string;
  temperature?: number;
}

export interface AICompletionResponse {
  text: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
  };
}
