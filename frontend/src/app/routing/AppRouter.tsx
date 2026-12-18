import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import Dashboard from "../../features/dashboard/Dashboard";

function ModulePlaceholder({ title }: { title: string }) {
    return (
        <div className="page-content">
            <div className="page-heading">
                <div>
                    <span className="eyebrow">AEROMIND INTELLIGENCE</span>
                    <h1>{title}</h1>
                    <p>This module is planned for a future development unit.</p>
                </div>
            </div>

            <section className="panel">
                <div className="empty-state">
                    <h3>Module foundation pending</h3>
                    <p>We'll implement this module in its designated phase.</p>
                </div>
            </section>
        </div>
    );
}

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: "ai", element: <ModulePlaceholder title="AI Command Center" /> },
            { path: "flights", element: <ModulePlaceholder title="Flight Operations" /> },
            { path: "network", element: <ModulePlaceholder title="Routes & Network" /> },
            { path: "revenue", element: <ModulePlaceholder title="Revenue Intelligence" /> },
            { path: "passengers", element: <ModulePlaceholder title="Passengers & Bookings" /> },
            { path: "fleet", element: <ModulePlaceholder title="Fleet Management" /> },
            { path: "maintenance", element: <ModulePlaceholder title="Maintenance" /> },
            { path: "ground", element: <ModulePlaceholder title="Ground Operations" /> },
            { path: "finance", element: <ModulePlaceholder title="Financial Intelligence" /> },
        ],
    },
]);