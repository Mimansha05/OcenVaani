/**
 * Shared code between client and server
 * Ocean data API types and functions
 */

export interface OceanApiResponse {
  answer: string;
  sql?: string;
  results?: any[];
  error?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
  sql?: string;
  results?: any[];
}

const API_BASE_URL = 'http://127.0.0.1:8002';

export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function askOceanQuestion(question: string, history?: ConversationMessage[]): Promise<OceanApiResponse> {
  try {
    const body: any = { question };
    if (history && history.length > 0) {
      body.history = history;
    }

    const response = await fetch(`${API_BASE_URL}/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Ocean API Error:', error);
    return {
      answer: 'Sorry, I encountered an error while analyzing ocean data. Please make sure the backend server is running on port 8002.',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
    });
    return response.ok;
  } catch (error) {
    console.error('Backend health check failed:', error);
    // Fallback to root endpoint
    try {
      const response = await fetch(`${API_BASE_URL}/`, {
        method: 'GET',
      });
      return response.ok;
    } catch (fallbackError) {
      console.error('Backend root check also failed:', fallbackError);
      return false;
    }
  }
}

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}
