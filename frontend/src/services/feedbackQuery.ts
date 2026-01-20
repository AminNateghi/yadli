import api from '@utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ById, FeedbackCreateDto, FeedbackDto } from '@shared/dist';
import { queryClient } from '@utils/queryClient';
import { setFeedbackBadge } from '@utils/authUtils';

const serviceName = 'feedback';
const endpoint = {
  url: serviceName,
  markAsRead: serviceName + '/mark-as-read',
};

export const useFeedbacks = (enabled: boolean) =>
  useQuery({
    queryKey: ['feedbacks'],
    queryFn: () => api.get<BaseResponse<FeedbackDto[]>>(endpoint.url).json(),
    enabled,
    select: res => {
      let result = false;
      res.data?.forEach(item => {
        if (item.status == 'Responded') result = true;
      });
      setFeedbackBadge(result);

      return res;
    },
  });

export const useFeedbackCreate = () =>
  useMutation({
    mutationFn: (payload: FeedbackCreateDto) => api.post<BaseResponse<null>>(endpoint.url, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
    },
  });

export const useFeedbackMarkAsRead = () =>
  useMutation({
    mutationFn: (payload: ById) => api.patch<BaseResponse<null>>(endpoint.markAsRead, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
    },
  });
