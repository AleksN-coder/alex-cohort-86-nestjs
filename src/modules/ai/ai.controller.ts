import { Body, Controller, Post } from '@nestjs/common';

import { Public } from '../auth/auth.decorators.js';
import AIService from './ai.service.js';
import { AIChatRequestDto } from './dto/index.js';

@Controller('ai')
class AIController {
  constructor(private readonly aiService: AIService) {}

  // Public - Временное решение
  @Public()
  @Post('chat') // http://localhost:3000/ai/chat
  async askAI(@Body() aiChatRequestDto: AIChatRequestDto): Promise<string> {
    return await this.aiService.getResultFromAI(aiChatRequestDto.message);
  }
}

export default AIController;
