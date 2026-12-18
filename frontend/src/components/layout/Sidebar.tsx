
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    BrainCircuit,
    Plane,
    Network,
    TrendingUp,
    Users,
    PlaneTakeoff,
    Wrench,
    BriefcaseBusiness,
    Wallet,
} from "lucide-react";

const navigation = [
    { label: "Executive Dashboard", path: "/", icon: LayoutDashboard },
    { label: "AI Command Center", path: "/ai", icon: BrainCircuit },
    { label: "Flight Operations", path: "/flights", icon: Plane },
    { label: "Routes & Network", path: "/network", icon: Network },
    { label: "Revenue Intelligence", path: "/revenue", icon: TrendingUp },
    { label: "Passengers & Bookings", path: "/passengers", icon: Users },
    { label: "Fleet Management", path: "/fleet", icon: PlaneTakeoff },
    { label: "Maintenance", path: "/maintenance", icon: Wrench },
    { label: "Ground Operations", path: "/ground", icon: BriefcaseBusiness },
    { label: "Financial Intelligence", path: "/finance", icon: Wallet },
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">A</div>
                <div>
                    <h2>AeroMind</h2>
                    <span>INTELLIGENCE</span>
                </div>
            </div>

            <div className="nav-label">WORKSPACE</div>

            <nav className="navigation">
                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `nav-item ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={18} />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="status-dot" />
                <span>System operational</span>
            </div>
        </aside>
    );
}
