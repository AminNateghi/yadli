const FeedbackTypeEnum = {
  Sent: 'Sent',
  Read: 'Read',
  Responded: 'Responded',
  Closed: 'Closed',
} as const;
export type FeedbackType = (typeof FeedbackTypeEnum)[keyof typeof FeedbackTypeEnum];

export interface FeedbackCreateDto {
  feedback: string;
}

export interface FeedbackDto {
  id: string;
  feedback: string;
  status: FeedbackType;
  response: string;
  createdAt: Date;
  updatedAt: Date;
}
