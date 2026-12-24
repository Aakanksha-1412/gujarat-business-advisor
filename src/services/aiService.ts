import { UserInputFormState, FeasibilityReport } from '../types';
import { buildReport } from './reportBuilder';

async function post(url: string, body: unknown) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export class AiService {
  /** Gets the report from the server. Falls back to the computed report if the server cannot be reached. */
  public static async generateFeasibilityReport(input: UserInputFormState): Promise<FeasibilityReport> {
    try {
      const response = await post('/api/analyze-feasibility', { input });
      if (!response.ok) throw new Error(`Server returned HTTP ${response.status}`);
      return (await response.json()).report;
    } catch (error) {
      console.warn('Server report failed, using the computed report:', error);
      return buildReport(input);
    }
  }

  /** Returns the answer, or the reason there is none. */
  public static async ask(input: UserInputFormState, question: string): Promise<{ answer: string } | { error: 'noKey' | 'failed' }> {
    try {
      const response = await post('/api/ask', { input, question });
      if (response.ok) return { answer: (await response.json()).answer };
      return { error: response.status === 503 ? 'noKey' : 'failed' };
    } catch {
      return { error: 'failed' };
    }
  }
}
