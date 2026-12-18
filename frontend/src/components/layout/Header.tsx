import { Moon, Sun, Bell } from "lucide-react";
import { useThemeStore } from "../../stores/themeStore";

export default function Header() {
    const { theme, toggleTheme } = useThemeStore();

    return (
        <header className="header">
            <div>
                <span className="header-breadcrumb">AEROMIND / WORKSPACE</span>
            </div>

            <div className="header-actions">
                <button className="icon-button" aria-label="Notifications">
                    <Bell size={19} />
                </button>

                <button
                    className="icon-button"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                >
                    {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
                </button>

                <div className="user-avatar">AD</div>
            </div>
        </header>
    );
}