import React from "react";
import { DashboardHeader } from "../components/dashboard/DashboardHeader.jsx";
import { DashboardNav } from "../components/dashboard/DashboardNav.jsx";
import { HomeView } from "../components/dashboard/HomeView.jsx";
import { ProductsView } from "../components/dashboard/ProductsView.jsx";
import { CompareView } from "../components/dashboard/CompareView.jsx";
import { BrandIcon } from "../assets/BrandIcon.jsx";

export function DashboardPage({
  user,
  isDark,
  onToggleTheme,
  onLogout,
  activeView,
  onViewChange,
  items,
  onExtractItem,
  editingItem,
  formVersion,
  onSaveItem,
  onCancelEdit,
  onStartEdit,
  onDeleteItem,
  onNewProduct,
  compareSelection,
  onSelectionChange,
  onClearSelection,
  statusMessage,
  statusType,
  isSaving
}) {
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <a className="brand dashboard-brand" href="#top" aria-label="Vesio home">
          <BrandIcon />
          <span>Vesio</span>
        </a>

        <div className="sidebar-label">Area personale</div>
        <DashboardNav activeView={activeView} onViewChange={onViewChange} />

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="sidebar-note-title">Il tuo spazio</span>
            <p>Salva, modifica e confronta i prodotti del tuo archivio.</p>
          </div>
          <button className="sidebar-logout" type="button" onClick={onLogout}>
            Esci dall'account
          </button>
        </div>
      </aside>

      <div className="dashboard-main" id="top">
        <DashboardHeader
          username={user?.username}
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          onLogout={onLogout}
          activeView={activeView}
          onNewProduct={onNewProduct}
        />

        <main className="dashboard-content">
          {activeView === "home" && (
            <HomeView
              items={items}
              username={user?.username}
              onNavigate={(view, focusForm) => {
                if (focusForm) onNewProduct();
                onViewChange(view);
              }}
            />
          )}

          {activeView === "products" && (
            <ProductsView
              items={items}
              formVersion={formVersion}
              onExtractItem={onExtractItem}
              editingItem={editingItem}
              onSaveItem={onSaveItem}
              onCancelEdit={onCancelEdit}
              onStartEdit={onStartEdit}
              onDeleteItem={onDeleteItem}
              onNewProduct={onNewProduct}
              statusMessage={statusMessage}
              statusType={statusType}
              isSaving={isSaving}
            />
          )}

          {activeView === "compare" && (
            <CompareView
              items={items}
              compareSelection={compareSelection}
              onSelectionChange={onSelectionChange}
              onClearSelection={onClearSelection}
            />
          )}
        </main>
      </div>
    </div>
  );
}
