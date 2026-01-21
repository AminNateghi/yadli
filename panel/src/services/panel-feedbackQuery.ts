import { PanelFeedbackCountDto, PanelFeedbackDto } from '@shared/dist';
import { useQuery } from '@tanstack/react-query';
import api from '@utils/httpClient';

const serviceName = 'feedback';
const endPoint = {
  url: serviceName,
  count: serviceName + '/count',
};

export const usePanelFeedbackCount = (enabled: boolean) =>
  useQuery({
    queryKey: ['feedbacks-count'],
    queryFn: () => api.get<PanelFeedbackCountDto>(endPoint.count).json(),
    enabled,
  });

export const usePanelFeedbacks = (enabled: boolean) =>
  useQuery({
    queryKey: ['feedbacks'],
    queryFn: () => api.get<PanelFeedbackDto[]>(endPoint.url).json(),
    enabled,
  });
