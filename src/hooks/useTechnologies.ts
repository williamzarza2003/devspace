import { useEffect, useState, type ChangeEvent } from "react";
import { initialTechnologies } from "../data/initialTechnologies";
import type {
  NotificationData,
  PendingConfirmation,
  SortOrder,
  Technology,
} from "../types/technology";
import { downloadJson } from "../utils/downloadJson";
import {
  ALL_CATEGORIES,
  filterTechnologies,
  loadStoredSortOrder,
  loadStoredTechnologies,
  parseImportedTechnologies,
  sortTechnologies,
  titleExists,
} from "../utils/technologies";

// Se reexportan para no romper los imports existentes de los componentes.
export type { NotificationData, SortOrder, Technology };

const TECHNOLOGIES_KEY = "devspace-technologies";
const SORT_ORDER_KEY = "devspace-sort-order";

export function useTechnologies() {
  const [technologies, setTechnologies] = useState<Technology[]>(() =>
    loadStoredTechnologies(localStorage.getItem(TECHNOLOGIES_KEY)),
  );

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(ALL_CATEGORIES);
  const [sortOrder, setSortOrder] = useState<SortOrder>(() =>
    loadStoredSortOrder(localStorage.getItem(SORT_ORDER_KEY)),
  );
  const [notification, setNotification] = useState<NotificationData | null>(
    null,
  );

  const [editingTechnology, setEditingTechnology] = useState<Technology | null>(
    null,
  );

  const [originalEditingTitle, setOriginalEditingTitle] = useState<
    string | null
  >(null);

  const [pendingConfirmation, setPendingConfirmation] =
    useState<PendingConfirmation | null>(null);

  const [pendingImport, setPendingImport] = useState<Technology[] | null>(null);

  useEffect(() => {
    localStorage.setItem(TECHNOLOGIES_KEY, JSON.stringify(technologies));
  }, [technologies]);

  useEffect(() => {
    localStorage.setItem(SORT_ORDER_KEY, sortOrder);
  }, [sortOrder]);

  const filteredTechnologies = filterTechnologies(
    technologies,
    search,
    categoryFilter,
  );

  const sortedTechnologies = sortTechnologies(filteredTechnologies, sortOrder);

  function handleAddTechnology(newTechnology: Technology) {
    if (titleExists(technologies, newTechnology.title)) {
      setNotification({
        message: `${newTechnology.title} ya está en tu lista.`,
        type: "error",
      });
      return;
    }

    setTechnologies((currentTechnologies) => [
      ...currentTechnologies,
      newTechnology,
    ]);

    setNotification({
      message: `Agregaste ${newTechnology.title}.`,
      type: "success",
    });
  }

  function handleDeleteTechnology(title: string) {
    setPendingConfirmation({
      title: `¿Eliminar ${title}?`,
      message: "Después no se puede recuperar.",
      action: "delete",
      technologyTitle: title,
    });
  }

  function handleEditTechnology(technology: Technology) {
    setEditingTechnology({ ...technology });
    setOriginalEditingTitle(technology.title);
  }

  function handleSaveEdit() {
    if (!editingTechnology || !originalEditingTitle) {
      return;
    }

    const cleanTitle = editingTechnology.title.trim();
    const cleanDescription = editingTechnology.description.trim();

    if (!cleanTitle || !cleanDescription) {
      setNotification({
        message: "Falta el nombre o la descripción. Completalos para guardar.",
        type: "error",
      });
      return;
    }

    if (titleExists(technologies, cleanTitle, originalEditingTitle)) {
      setNotification({
        message: `Ya tenés otra tecnología llamada ${cleanTitle}. Usá otro nombre.`,
        type: "error",
      });
      return;
    }

    const updatedTechnology = {
      ...editingTechnology,
      title: cleanTitle,
      description: cleanDescription,
    };

    setTechnologies((currentTechnologies) =>
      currentTechnologies.map((technology) =>
        technology.title === originalEditingTitle
          ? updatedTechnology
          : technology,
      ),
    );

    setEditingTechnology(null);
    setOriginalEditingTitle(null);

    setNotification({
      message: "Cambios guardados.",
      type: "success",
    });
  }

  function handleCancelEdit() {
    setEditingTechnology(null);
    setOriginalEditingTitle(null);
  }

  function handleResetTechnologies() {
    setPendingConfirmation({
      title: "¿Volver a la lista de ejemplo?",
      message: "Se pierden los cambios que hiciste.",
      action: "reset",
    });
  }

  function handleConfirmAction() {
    if (!pendingConfirmation) {
      return;
    }

    if (pendingConfirmation.action === "delete") {
      const title = pendingConfirmation.technologyTitle;

      if (title) {
        setTechnologies((currentTechnologies) =>
          currentTechnologies.filter(
            (technology) => technology.title !== title,
          ),
        );

        setNotification({
          message: `Eliminaste ${title}.`,
          type: "success",
        });
      }
    } else {
      setTechnologies(initialTechnologies);

      setNotification({
        message: "Se cargó de nuevo la lista de ejemplo.",
        type: "success",
      });
    }

    setPendingConfirmation(null);
  }

  function handleCancelConfirmation() {
    setPendingConfirmation(null);
  }

  function handleExportTechnologies() {
    downloadJson(technologies, "devspace-technologies.json");

    setNotification({
      message: "Se descargó devspace-technologies.json.",
      type: "success",
    });
  }

  function handleImportTechnologies(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.name.toLowerCase().endsWith(".json")) {
      setNotification({
        message: "Ese archivo no es .json. Elegí uno que termine en .json.",
        type: "error",
      });
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        setPendingImport(parseImportedTechnologies(reader.result as string));

        setNotification({
          message: "El archivo está bien. Confirmá para importarlo.",
          type: "info",
        });
      } catch (error) {
        setNotification({
          message:
            error instanceof Error
              ? error.message
              : "No se pudo leer el archivo. Probá de nuevo.",
          type: "error",
        });
      } finally {
        event.target.value = "";
      }
    };

    reader.onerror = () => {
      setNotification({
        message: "No se pudo abrir el archivo. Probá de nuevo o elegí otro.",
        type: "error",
      });
      event.target.value = "";
    };

    reader.readAsText(file);
  }

  function handleConfirmImport() {
    if (!pendingImport) {
      return;
    }

    setTechnologies(pendingImport);
    setPendingImport(null);
    setEditingTechnology(null);
    setOriginalEditingTitle(null);

    setNotification({
      message:
        pendingImport.length === 1
          ? "Se importó 1 tecnología."
          : `Se importaron ${pendingImport.length} tecnologías.`,
      type: "success",
    });
  }

  function handleCancelImport() {
    setPendingImport(null);
  }

  return {
    technologies,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    notification,
    setNotification,
    editingTechnology,
    setEditingTechnology,
    filteredTechnologies,
    handleAddTechnology,
    handleDeleteTechnology,
    handleEditTechnology,
    handleSaveEdit,
    handleCancelEdit,
    handleResetTechnologies,
    pendingConfirmation,
    handleConfirmAction,
    handleCancelConfirmation,
    sortOrder,
    setSortOrder,
    sortedTechnologies,
    handleExportTechnologies,
    pendingImport,
    handleImportTechnologies,
    handleConfirmImport,
    handleCancelImport,
  };
}
