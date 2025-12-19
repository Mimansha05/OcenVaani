export interface ApiResponse {
  answer: string;
  sql?: string;
  results?: any[];
  error?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  type: 'user' | 'bot';
  timestamp: Date;
  sql?: string;
  results?: any[];
}

const API_BASE_URL = 'http://127.0.0.1:8001';

export async function askQuestion(question: string): Promise<ApiResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      answer: 'Sorry, I encountered an error while processing your question. Please make sure the backend server is running.',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export async function checkServerStatus(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
    });
    return response.ok;
  } catch (error) {
    console.error('Server status check failed:', error);
    return false;
  }
}