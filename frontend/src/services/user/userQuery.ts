import api from '../../utils/httpClient';
import type { ResponseUserDto, UserPayloadDto } from '@shared/dist';
import { useMutation, useQuery } from '@tanstack/react-query';
import { queryClient } from '@utils/queryClient';

const serviceName = 'user';

const endpoint = {
  url: serviceName,
};

export const useUserProfile = (enabled: boolean) =>
  useQuery({
    queryKey: ['user-profile'],
    queryFn: () => api.get<ResponseUserDto>(endpoint.url).json(),
    enabled,
  });

export const useUserProfileUpdate = () =>
  useMutation({
    mutationFn: (payload: UserPayloadDto) => api.patch(endpoint.url, { json: payload }).json(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['user-profile'] }),
  });
