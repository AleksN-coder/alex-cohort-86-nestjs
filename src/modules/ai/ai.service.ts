import { Injectable } from '@nestjs/common';

import GeminiClient from './clients/gemini.client.js';

@Injectable()
class AIService {
  constructor(private readonly geminiClient: GeminiClient) {}

  async getResultFromAI(message: string): Promise<string> {
    return await this.geminiClient.generateContent(message);
  }
}

export default AIService;
