import React from "react";
import { Icon } from "../common/Icon.jsx";

const VIEWS = [
  { id: "home", label: "Home", icon: "home" },
  { id: "products", label: "I miei prodotti", icon: "box" },
  { id: "compare", label: "Confronta", icon: "scale" }
];

export function DashboardNav({ activeView, onViewChange }) {
  return (
    <nav className="app-nav" aria-label="Navigazione account">
      {VIEWS.map((view) => (
        <button
          key={view.id}
          className={`app-nav-link ${activeView === view.id ? "active" : ""}`}
          type="button"
          onClick={() => onViewChange(view.id)}
          aria-current={activeView === view.id ? "page" : undefined}
        >
          <Icon name={view.icon} size={19} />
          <span>{view.label}</span>
        </button>
      ))}
    </nav>
  );
}
