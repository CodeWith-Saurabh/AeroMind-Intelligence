export interface SystemInfo {
    application: string;
    version: string;
    environment: string;
    status: string;
    api_version: string;
}

export interface HealthStatus {
    status: string;
    database: string;
}

export interface ApiError {
    detail?: string | Record<string, unknown>;
}