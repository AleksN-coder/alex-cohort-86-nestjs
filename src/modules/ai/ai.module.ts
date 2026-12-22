import { Module } from '@nestjs/common';

import AIController from './ai.controller.js';
import AIService from './ai.service.js';
import GeminiClient from './clients/gemini.client.js';

@Module({
  controllers: [AIController],
  providers: [AIService, GeminiClient],
  exports: [AIService],
})
class AIModule {}

export default AIModule;
