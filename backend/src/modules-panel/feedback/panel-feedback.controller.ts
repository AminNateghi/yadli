import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { PanelFeedbackService } from './panel-feedback.service';
import type { ById, PanelFeedbackUpdateDto } from '@shared/dist';
import { AuthGuard, RolesType } from '@modules/auth/jwt/roles.decorator';

@AuthGuard(RolesType.Admin)
@Controller('panel/feedback')
export class PanelFeedbackController {
  constructor(private readonly feedbackService: PanelFeedbackService) {}

  @Get('count')
  async count() {
    return this.feedbackService.count();
  }

  @Get()
  async list() {
    return this.feedbackService.list();
  }

  @Get(':id')
  async view(@Param() payload: ById) {
    return this.feedbackService.view(payload.id);
  }

  @Patch()
  async answer(@Body() payload: PanelFeedbackUpdateDto) {
    return this.feedbackService.answer(payload);
  }
}
