import { FeedbackType } from './feedback.interface.js';
import { PanelUserDto } from './panel-user.interface.js';

export interface PanelAnswerDto {
  answer: string;
}

export interface PanelFeedbackDto {
  id: string;
  feedback: string;
  status: FeedbackType;
  response: string | null;
  user: PanelUserDto | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PanelFeedbackCountDto {
  total: number;
  sent: number;
  read: number;
  responded: number;
  closed: number;
}

export interface PanelFeedbackUpdateDto {
  id: string;
  answer: string;
}
