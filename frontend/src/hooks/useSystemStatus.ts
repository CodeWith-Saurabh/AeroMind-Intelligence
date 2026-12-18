import { useQuery } from "@tanstack/react-query";
import { systemService } from "../services/systemService";

export function useSystemInfo() {
    return useQuery({
        queryKey: ["system", "info"],
        queryFn: systemService.getSystemInfo,
        staleTime: 60_000,
        retry: 1,
    });
}

export function useDatabaseHealth() {
    return useQuery({
        queryKey: ["system", "database-health"],
        queryFn: systemService.getDatabaseHealth,
        staleTime: 15_000,
        retry: 1,
        refetchInterval: 30_000,
    });
}