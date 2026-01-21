import { PanelFeedbackCountDto, PanelFeedbackDto, PanelFeedbackUpdateDto } from '@shared/dist';
import { useMutation, useQuery } from '@tanstack/react-query';
import api from '@utils/httpClient';
import { queryClient } from '@utils/queryClient';

const serviceName = 'feedback';
const endPoint = {
  url: serviceName,
  view: serviceName + '/:id',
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

export const usePanelFeedbackView = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['feedback', id],
    queryFn: () => api.get<PanelFeedbackDto>(endPoint.view.replace(':id', id)).json(),
    enabled,
  });

export const usePanelFeedbacksAnswer = () =>
  useMutation({
    mutationFn: (payload: PanelFeedbackUpdateDto) => api.patch(endPoint.url, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
      queryClient.invalidateQueries({ queryKey: ['feedbacks-count'] });
    },
  });
