import { useQuery } from '@tanstack/react-query';
import api from '../api/api';

export function usePredictiveMaintenance(id) {
  const { data: maintenanceData = {}, isLoading, error } = useQuery({
    queryKey: ['predictive-maintenance', id],
    queryFn: async () => {
      const { data } = await api.get(`/api/maintenance/predictive/${id}`);
      return data; // should be an object with { id, article, description, last_repair_date, next_maintenance_checkup }
    },
    staleTime: 60_000, // 1 min cache
    refetchInterval: 10000, // 10 seconds refetch interval
    refetchOnMount: "always",
    refetchIntervalInBackground: false,
    enabled: !!id, // Only run query if id is provided
  });

  return { maintenanceData, loading: isLoading, error };
}