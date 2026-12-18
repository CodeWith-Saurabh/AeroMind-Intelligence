
import {
    Plane,
    Users,
    TrendingUp,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
    BrainCircuit,
} from "lucide-react";

import SystemStatus from "../../components/common/SystemStatus";

const metrics = [
    {
        title: "Total Flights",
        value: "—",
        change: "Awaiting data",
        positive: true,
        icon: Plane,
    },
    {
        title: "Active Passengers",
        value: "—",
        change: "Awaiting data",
        positive: true,
        icon: Users,
    },
    {
        title: "Revenue",
        value: "—",
        change: "Awaiting data",
        positive: true,
        icon: TrendingUp,
    },
    {
        title: "Operational Performance",
        value: "—",
        change: "Awaiting data",
        positive: true,
        icon: Activity,
    },
];

export default function Dashboard() {
    return (
        <div className="page-content">
            <div className="page-heading">
                <div>
                    <span className="eyebrow">AIRLINE INTELLIGENCE PLATFORM</span>
                    <h1>Executive Overview</h1>
                    <p>
                        Your centralized view of airline performance and operations.
                    </p>
                </div>

                <div className="demo-indicator">
                    <span className="status-dot" />
                    Demo environment
                </div>
            </div>

            <SystemStatus />

            <section className="metrics-grid">
                {metrics.map((metric) => {
                    const Icon = metric.icon;

                    return (
                        <article className="metric-card" key={metric.title}>
                            <div className="metric-top">
                                <span>{metric.title}</span>
                                <Icon size={19} />
                            </div>

                            <div className="metric-value">{metric.value}</div>

                            <div className="metric-change">
                                {metric.positive ? (
                                    <ArrowUpRight size={15} />
                                ) : (
                                    <ArrowDownRight size={15} />
                                )}
                                <span>{metric.change}</span>
                            </div>
                        </article>
                    );
                })}
            </section>

            <section className="dashboard-grid">
                <article className="panel performance-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Performance Intelligence</h3>
                            <p>Operational and commercial performance overview</p>
                        </div>
                        <span className="panel-tag">LIVE DATA PENDING</span>
                    </div>

                    <div className="empty-state">
                        <Activity size={32} />
                        <h3>Intelligence data will appear here</h3>
                        <p>
                            Connect your airline data sources to begin monitoring
                            performance and trends.
                        </p>
                    </div>
                </article>

                <article className="panel ai-panel">
                    <div className="ai-heading">
                        <BrainCircuit size={22} />
                        <h3>AI Intelligence</h3>
                    </div>

                    <div className="empty-state">
                        <BrainCircuit size={32} />
                        <h3>Your AI command center</h3>
                        <p>
                            Ask questions about flights, revenue, routes and
                            operational performance.
                        </p>
                    </div>
                </article>
            </section>

            <section className="panel activity-panel">
                <div className="panel-heading">
                    <div>
                        <h3>Recent Operational Activity</h3>
                        <p>Latest airline events and system updates</p>
                    </div>
                </div>

                <div className="empty-state compact">
                    <p>No operational events available yet.</p>
                </div>
            </section>
        </div>
    );
}
