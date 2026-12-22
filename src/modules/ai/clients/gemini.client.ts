import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GoogleGenAI, type GenerateContentResponse } from '@google/genai';

@Injectable()
class GeminiClient {
  private readonly genAI: GoogleGenAI;

  constructor() {
    this.genAI = new GoogleGenAI({ apiKey: process.env.GEMNINI_API_KEY! });
  }

  // Отправить prompt на Google Gemini и получить ответ от него
  async generateContent(message: string): Promise<string> {
    try {
      const responseFromAI: GenerateContentResponse =
        await this.genAI.models.generateContent({
          model: process.env.GEMINI_MODEL!,
          contents: message,
        });

      const text: string | undefined = responseFromAI.text;

      if (!text) {
        throw new InternalServerErrorException(
          'Gemini returned an empty response',
        );
      }

      return text;
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Failed to generate content with Gemini. Please rty again',
      );
    }
  }
}

export default GeminiClient;
