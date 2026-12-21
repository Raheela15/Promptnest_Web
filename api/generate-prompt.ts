import type { IncomingMessage, ServerResponse } from 'http';
import { generatePromptFromImage, type GeneratePromptInput } from '../server/geminiPrompt';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  let body: GeneratePromptInput = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as GeneratePromptInput;
    } catch {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body as GeneratePromptInput;
  }

  const result = await generatePromptFromImage(body);
  res.status(result.status).json(result.body);
}
