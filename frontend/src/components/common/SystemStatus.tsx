import { useSystemInfo, useDatabaseHealth } from "../../hooks/useSystemStatus";

function StatusIndicator({
    label,
    connected,
    loading,
}: {
    label: string;
    connected: boolean;
    loading: boolean;
}) {
    const statusText = loading
        ? "Checking..."
        : connected
            ? "Connected"
            : "Unavailable";

    return (
        <div className="system-status-item">
            <span
                className={`system-status-dot ${loading ? "checking" : connected ? "online" : "offline"
                    }`}
            />
            <div>
                <span className="system-status-label">{label}</span>
                <strong>{statusText}</strong>
            </div>
        </div>
    );
}

export default function SystemStatus() {
    const systemQuery = useSystemInfo();
    const databaseQuery = useDatabaseHealth();

    const backendConnected =
        systemQuery.isSuccess &&
        systemQuery.data.status === "operational";

    const databaseConnected =
        databaseQuery.isSuccess &&
        databaseQuery.data.status === "healthy";

    return (
        <section className="panel system-status-panel">
            <div className="panel-heading">
                <div>
                    <h3>Platform Connectivity</h3>
                    <p>Live connection status from application services</p>
                </div>

                <span className="panel-tag">LIVE CHECK</span>
            </div>

            <div className="system-status-grid">
                <StatusIndicator
                    label="FastAPI Backend"
                    connected={backendConnected}
                    loading={systemQuery.isPending}
                />

                <StatusIndicator
                    label="PostgreSQL Database"
                    connected={databaseConnected}
                    loading={databaseQuery.isPending}
                />
            </div>

            {(systemQuery.isError || databaseQuery.isError) && (
                <div className="system-status-error">
                    One or more services are unavailable. Check your backend and
                    database services.
                    <button
                        type="button"
                        onClick={() => {
                            void systemQuery.refetch();
                            void databaseQuery.refetch();
                        }}
                    >
                        Retry
                    </button>
                </div>
            )}

            {systemQuery.isSuccess && (
                <div className="system-status-footer">
                    {systemQuery.data.application} · Version{" "}
                    {systemQuery.data.version} · {systemQuery.data.environment}
                </div>
            )}
        </section>
    );
}