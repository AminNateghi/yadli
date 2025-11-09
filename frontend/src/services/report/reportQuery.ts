import { ReportSummaryDto } from '@shared/dist';
import api from '../../utils/httpClient';
import { useQuery } from '@tanstack/react-query';

const serviceName = 'report';

const endpoint = {
  summery: serviceName + '/summary',
};

export const useReportSummary = (enabled: boolean) =>
  useQuery({
    queryKey: ['report-summary'],
    queryFn: () => api.get<ReportSummaryDto>(endpoint.summery).json(),
    enabled,
  });
