
import { useState } from "react";

import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  CircleHelp,
  LogOut,
  WalletCards,
} from "lucide-react";

import "./Sidebar.css";

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("Dashboard");

  const menuItems = [
    {
      name: "Dashboard",
      id: "dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Transactions",
      id: "transactions",
      icon: ArrowLeftRight,
    },
    {
      name: "Budgets",
      id: "budgets",
      icon: Wallet,
    },
    {
      name: "Analytics",
      id: "analytics",
      icon: ChartNoAxesCombined,
    },
  ];

  const bottomItems = [
    {
      name: "Settings",
      id: "settings",
      icon: Settings,
    },
    {
      name: "Help & Support",
      id: "help",
      icon: CircleHelp,
    },
  ];

  const handleNavigation = (itemName: string, sectionId: string) => {
    setActiveItem(itemName);

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <WalletCards size={25} />
        </div>

        <h2>FinancialFlow</h2>
      </div>

      {/* Main Menu */}
      <div className="sidebar-section">
        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.name}
                className={`sidebar-link ${
                  activeItem === item.name ? "active" : ""
                }`}
                onClick={() =>
                  handleNavigation(item.name, item.id)
                }
              >
                <Icon size={20} />

                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Menu */}
      <div className="sidebar-bottom">

        <div className="sidebar-section">
          {bottomItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.name}
                className={`sidebar-link ${
                  activeItem === item.name ? "active" : ""
                }`}
                onClick={() =>
                  handleNavigation(item.name, item.id)
                }
              >
                <Icon size={20} />

                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Profile */}
        <div className="sidebar-profile">
          <div className="profile-avatar">
            RJ
          </div>

          <div className="profile-info">
            <h4>RJ</h4>
            <p>Personal Account</p>
          </div>

          <LogOut
            size={18}
            className="logout-icon"
          />
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;
