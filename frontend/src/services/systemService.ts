import api from "../lib/api";
import type { SystemInfo, HealthStatus } from "../types/api";

export const systemService = {
    async getSystemInfo(): Promise<SystemInfo> {
        const response = await api.get<SystemInfo>("/system/info");
        return response.data;
    },

    async getDatabaseHealth(): Promise<HealthStatus> {
        const response = await api.get<HealthStatus>("/health/db");
        return response.data;
    },
};