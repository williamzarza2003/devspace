import { useCallback } from "react";
import "./App.css";

import Header from "./components/Header";
import InfoCard from "./components/InfoCard";
import TechnologyForm from "./components/TechnologyForm";
import EditTechnologyForm from "./components/EditTechnologyForm";
import TechnologyFilters from "./components/TechnologyFilters";
import Notification from "./components/Notification";
import ConfirmModal from "./components/ConfirmModal";
import DashboardStats from "./components/DashboardStats";

import { useTechnologies } from "./hooks/useTechnologies";
import { isSortOrder } from "./types/technology";

function App() {
  const {
    technologies,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    sortOrder,
    setSortOrder,
    sortedTechnologies,
    editingTechnology,
    setEditingTechnology,
    filteredTechnologies,
    handleAddTechnology,
    handleDeleteTechnology,
    handleEditTechnology,
    handleSaveEdit,
    handleCancelEdit,
    handleResetTechnologies,
    notification,
    setNotification,
    pendingConfirmation,
    handleConfirmAction,
    handleCancelConfirmation,
    handleExportTechnologies,
    pendingImport,
    handleImportTechnologies,
    handleConfirmImport,
    handleCancelImport,
  } = useTechnologies();

  const handleCloseNotification = useCallback(() => {
    setNotification(null);
  }, [setNotification]);

  return (
    <>
      <main className="dashboard">
        <Header />

        <section className="hero">
          <h1>DEVSPACE</h1>
          <p>Acá anoto las tecnologías que uso y las que quiero aprender.</p>
        </section>
        <DashboardStats technologies={technologies} />

        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={handleCloseNotification}
          />
        )}

        <div className="toolbar">
          <TechnologyForm onAdd={handleAddTechnology} />

          <div className="toolbar-actions">
            <button
              className="export-button"
              type="button"
              onClick={handleExportTechnologies}
            >
              <span aria-hidden="true">↓</span> Exportar JSON
            </button>

            <input
              id="import-json"
              type="file"
              accept=".json,application/json"
              className="visually-hidden"
              onChange={handleImportTechnologies}
            />

            <label htmlFor="import-json" className="export-button">
              <span aria-hidden="true">↑</span> Importar JSON
            </label>

            <button
              className="reset-button"
              type="button"
              onClick={handleResetTechnologies}
            >
              Volver a la lista de ejemplo
            </button>
          </div>
        </div>

        <div className="section-heading">
          <h2>Mis tecnologías</h2>

          <span className="technology-count">
            Mostrando {filteredTechnologies.length} de {technologies.length}
          </span>
        </div>

        <TechnologyFilters
          search={search}
          onSearchChange={setSearch}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
        />

        <div className="sort-control">
          <label htmlFor="technology-sort">Ordenar por</label>

          <div className="sort-select-wrapper">
            <select
              id="technology-sort"
              value={sortOrder}
              onChange={(event) => {
                if (isSortOrder(event.target.value)) {
                  setSortOrder(event.target.value);
                }
              }}
            >
              <option value="default">Como las fui cargando</option>
              <option value="az">Nombre: A → Z</option>
              <option value="za">Nombre: Z → A</option>
              <option value="category">Categoría</option>
            </select>
          </div>
        </div>

        {editingTechnology && (
          <EditTechnologyForm
            technology={editingTechnology}
            onChange={setEditingTechnology}
            onSave={handleSaveEdit}
            onCancel={handleCancelEdit}
          />
        )}

        <section className="cards">
          {filteredTechnologies.length > 0 ? (
            sortedTechnologies.map((technology) => (
              <InfoCard
                key={technology.title}
                label={technology.label}
                title={technology.title}
                description={technology.description}
                onEdit={() => handleEditTechnology(technology)}
                onDelete={() => handleDeleteTechnology(technology.title)}
              />
            ))
          ) : (
            <div className="empty-state">
              {technologies.length === 0 ? (
                <>
                  <h3>No hay tecnologías cargadas</h3>
                  <p>Agregá una con el formulario de arriba.</p>
                </>
              ) : (
                <>
                  <h3>Sin resultados</h3>
                  <p>Probá con otro nombre o elegí «Todas las categorías».</p>
                </>
              )}
            </div>
          )}
        </section>

        <footer>DEVSPACE · Hecho por William Zarza en Ciudad del Este</footer>
      </main>

      {pendingConfirmation && (
        <ConfirmModal
          title={pendingConfirmation.title}
          message={pendingConfirmation.message}
          confirmLabel={
            pendingConfirmation.action === "delete"
              ? "Eliminar"
              : "Volver a la lista"
          }
          onConfirm={handleConfirmAction}
          onCancel={handleCancelConfirmation}
        />
      )}

      {pendingImport && (
        <ConfirmModal
          title="¿Importar este archivo?"
          message={`Lo que tenés ahora se reemplaza por ${
            pendingImport.length === 1
              ? "la tecnología"
              : `las ${pendingImport.length} tecnologías`
          } del archivo.`}
          confirmLabel="Importar"
          onConfirm={handleConfirmImport}
          onCancel={handleCancelImport}
        />
      )}
    </>
  );
}

export default App;
