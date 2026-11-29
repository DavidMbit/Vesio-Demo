import React, { useCallback, useEffect, useState } from "react";
import { useTheme } from "./hooks/useTheme.js";
import {
  backendLogin,
  backendRegisterUser,
  getAuthUser,
  saveSession,
  getPersistedSession,
  clearPersistedSession
} from "./services/authService.js";
import {
  backendGetItemsWithDetails,
  backendCreateItem,
  backendUpdateItem,
  backendDeleteItem,
  backendUploadItemImage,
  createSpecialization,
  updateSpecialization,
  getCreatedItemId
} from "./services/itemService.js";
import { getCategoryIdFromType } from "./constants/config.js";
import { LandingPage } from "./pages/LandingPage.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { backendExtractItemFromUrl } from "./services/api.js";

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const persisted = getPersistedSession();

  const [currentUser, setCurrentUser] = useState(persisted?.currentUser || null);
  const [token, setToken] = useState(persisted?.token || null);
  const [authStatusMessage, setAuthStatusMessage] = useState("");
  const [authStatusType, setAuthStatusType] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const [items, setItems] = useState([]);
  const [activeView, setActiveView] = useState("home");
  const [editingItem, setEditingItem] = useState(null);
  const [compareSelection, setCompareSelection] = useState([]);
  const [productStatusMessage, setProductStatusMessage] = useState("");
  const [productStatusType, setProductStatusType] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [formVersion, setFormVersion] = useState(0);

  const fetchItems = useCallback(async (authToken) => {
    if (!authToken) return;
    try {
      const data = await backendGetItemsWithDetails(authToken);
      setItems(data);
      setCompareSelection((prev) =>
        prev.filter((id) => data.some((item) => String(item.id) === String(id)))
      );
    } catch (err) {
      console.error("Errore nel caricamento dei prodotti:", err);
      setProductStatusMessage(err.message || "Errore nel caricamento dei prodotti.");
      setProductStatusType("error");
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    fetchItems(token);
  }, [token, fetchItems]);

  const handleLogin = async (username, password) => {
    setIsAuthLoading(true);
    setAuthStatusMessage("");
    setAuthStatusType("");

    try {
      const response = await backendLogin(username, password);
      const user = getAuthUser(response);
      const authToken = response?.token;

      if (!authToken) {
        throw new Error("La risposta di login non contiene un token valido.");
      }

      setToken(authToken);
      setCurrentUser(user);
      saveSession(user, authToken);
      setActiveView("home");
      setAuthStatusMessage("Accesso eseguito.");
      setAuthStatusType("ok");
      await fetchItems(authToken);
    } catch (error) {
      setCurrentUser(null);
      setToken(null);
      setItems([]);
      setAuthStatusMessage(`Login non riuscito: ${error.message}`);
      setAuthStatusType("error");
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleRegister = async (username, email, password) => {
    setIsAuthLoading(true);
    setAuthStatusMessage("");
    setAuthStatusType("");

    try {
      await backendRegisterUser(username, email, password);
      setAuthStatusMessage("Account creato con successo. Puoi accedere.");
      setAuthStatusType("ok");
      return true;
    } catch (error) {
      setAuthStatusMessage(`Registrazione non riuscita: ${error.message}`);
      setAuthStatusType("error");
      return false;
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToken(null);
    setItems([]);
    setEditingItem(null);
    setCompareSelection([]);
    setActiveView("home");
    setFormVersion((value) => value + 1);
    clearPersistedSession();
    setAuthStatusMessage("");
    setAuthStatusType("");
    setProductStatusMessage("");
  };

  const handleExtractItem = async (url) => {
    if (!token) {
      throw new Error("Devi effettuare l'accesso per estrarre i dati.");
    }

    return backendExtractItemFromUrl(url, token);
  };

  const handleSaveItem = async ({
    type,
    name,
    price,
    condition,
    sourceUrl,
    notes,
    specializationData,
    imageFile
  }) => {
    if (!token) return;

    setIsSaving(true);
    setProductStatusMessage("");
    setProductStatusType("");

    const itemPayload = {
      categoryId: getCategoryIdFromType(type),
      name,
      price,
      condition: condition || "USED",
      sourceUrl,
      notes
    };

    try {
      let itemId;

      if (editingItem) {
        const updated = await backendUpdateItem(editingItem.id, itemPayload, token);
        itemId = getCreatedItemId(updated) || editingItem.id;
        await updateSpecialization(type, editingItem.id, specializationData, token);
      } else {
        const created = await backendCreateItem(itemPayload, token);
        itemId = getCreatedItemId(created);
        if (!itemId) {
          throw new Error("La risposta di creazione non contiene un ID valido.");
        }
        await createSpecialization(type, itemId, specializationData, token);
      }

      let imageWarning = "";
      if (imageFile && itemId) {
        try {
          await backendUploadItemImage(itemId, imageFile, token);
        } catch (error) {
          imageWarning = ` Il prodotto è stato salvato, ma l'immagine non è stata caricata: ${error.message}`;
        }
      }

      setEditingItem(null);
      setFormVersion((value) => value + 1);
      setProductStatusMessage(
        imageWarning
          ? `Operazione completata.${imageWarning}`
          : editingItem
            ? "Prodotto aggiornato."
            : "Prodotto salvato."
      );
      setProductStatusType(imageWarning ? "error" : "ok");
      await fetchItems(token);
    } catch (error) {
      console.error("Errore salvataggio:", error);
      setProductStatusMessage(error.message || "Errore durante il salvataggio.");
      setProductStatusType("error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteItem = async (itemId, itemName) => {
    if (!token) return;
    const confirmed = window.confirm(`Vuoi eliminare "${itemName || "questo prodotto"}"?`);
    if (!confirmed) return;

    try {
      await backendDeleteItem(itemId, token);
      if (editingItem && String(editingItem.id) === String(itemId)) {
        setEditingItem(null);
        setFormVersion((value) => value + 1);
      }
      setProductStatusMessage("Prodotto eliminato.");
      setProductStatusType("ok");
      await fetchItems(token);
    } catch (error) {
      console.error("Errore eliminazione:", error);
      setProductStatusMessage(error.message || "Errore durante l'eliminazione.");
      setProductStatusType("error");
    }
  };

  const handleStartEdit = (item) => {
    setEditingItem(item);
    setProductStatusMessage("");
    setProductStatusType("");
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setFormVersion((value) => value + 1);
    setProductStatusMessage("Modifica annullata.");
    setProductStatusType("");
  };

  const handleNewProduct = () => {
    setEditingItem(null);
    setFormVersion((value) => value + 1);
    setProductStatusMessage("");
    setProductStatusType("");
  };

  if (!currentUser) {
    return (
      <LandingPage
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onLogin={handleLogin}
        onRegister={handleRegister}
        authStatusMessage={authStatusMessage}
        authStatusType={authStatusType}
        isAuthLoading={isAuthLoading}
      />
    );
  }

  return (
    <DashboardPage
      user={currentUser}
      isDark={isDark}
      onToggleTheme={toggleTheme}
      onLogout={handleLogout}
      activeView={activeView}
      onViewChange={setActiveView}
      items={items}
      editingItem={editingItem}
      formVersion={formVersion}
      onSaveItem={handleSaveItem}
      onCancelEdit={handleCancelEdit}
      onStartEdit={handleStartEdit}
      onDeleteItem={handleDeleteItem}
      onNewProduct={handleNewProduct}
      onExtractItem={handleExtractItem}
      compareSelection={compareSelection}
      onSelectionChange={setCompareSelection}
      onClearSelection={() => setCompareSelection([])}
      statusMessage={productStatusMessage}
      statusType={productStatusType}
      isSaving={isSaving}
    />
  );
}

export default App;
