import api from '@utils/httpClient';
import type { UserResponseDto, UserPayloadDto } from '@shared/dist';
import { useMutation, useQuery } from '@tanstack/react-query';
import { queryClient } from '@utils/queryClient';
import { setFeedbackBadge, setNotificationBadge, setReminderBadge } from '@utils/authUtils';

const serviceName = 'user';

const endpoint = {
  url: serviceName,
};

export const useUserProfile = (enabled: boolean) =>
  useQuery({
    queryKey: ['user-profile'],
    queryFn: () => api.get<UserResponseDto>(endpoint.url).json(),
    enabled,
    select: res => {
      setNotificationBadge(res.shouldNotification);
      setReminderBadge(res.shouldReminder);
      setFeedbackBadge(res.shouldFeedback);
      return res;
    },
  });

export const useUserProfileUpdate = () =>
  useMutation({
    mutationFn: (payload: UserPayloadDto) => api.patch(endpoint.url, { json: payload }).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['user-profile'] }),
  });
