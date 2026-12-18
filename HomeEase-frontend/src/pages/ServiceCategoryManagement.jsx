import { demoFetch as fetch } from "../services/demoApi";
import { useEffect, useState } from "react";
import "./ServiceCategoryManagement.css";

function ServiceCategoryManagement() {
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState(null);

  const [error, setError] = useState("");

  // =========================================================
  // FETCH CATEGORIES
  // =========================================================

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:8080/api/service-categories",
      );

      if (!response.ok) {
        throw new Error(`Failed to load categories (${response.status})`);
      }

      const responseText = await response.text();

      let data = [];

      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Invalid category response:", responseText);

          throw new Error("Backend returned an invalid category response.");
        }
      }

      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Category fetch error:", error);

      setError(error.message || "Unable to load service categories.");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // ADD / UPDATE CATEGORY
  // =========================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      setError("Category name is required.");
      return;
    }

    try {
      setSaving(true);

      const url = editingId
        ? `http://localhost:8080/api/service-categories/${editingId}`
        : "http://localhost:8080/api/service-categories";

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          description: trimmedDescription,
        }),
      });

      const responseText = await response.text();

      if (!response.ok) {
        let backendMessage = "";

        if (responseText.trim()) {
          try {
            const data = JSON.parse(responseText);

            backendMessage = data?.message || data?.error || "";
          } catch {
            backendMessage = responseText;
          }
        }

        throw new Error(
          backendMessage || `Failed to save category (${response.status})`,
        );
      }

      setName("");
      setDescription("");
      setEditingId(null);

      await fetchCategories();
    } catch (error) {
      console.error("Save category error:", error);

      setError(error.message || "Unable to save service category.");
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // EDIT
  // =========================================================

  const handleEdit = (category) => {
    setEditingId(category.categoryId);
    setName(category.name || "");
    setDescription(category.description || "");
    setError("");
  };

  // =========================================================
  // DELETE
  // =========================================================

  const handleDelete = async (categoryId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service category?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(categoryId);
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/service-categories/${categoryId}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Failed to delete category (${response.status})`);
      }

      if (editingId === categoryId) {
        cancelEdit();
      }

      await fetchCategories();
    } catch (error) {
      console.error("Delete category error:", error);

      setError(error.message || "Unable to delete service category.");
    } finally {
      setDeletingId(null);
    }
  };

  // =========================================================
  // ACTIVE / INACTIVE
  // =========================================================

  const handleStatusChange = async (categoryId, active) => {
    try {
      setStatusUpdatingId(categoryId);
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/service-categories/${categoryId}/status?active=${active}`,
        {
          method: "PUT",
        },
      );

      if (!response.ok) {
        throw new Error(
          `Failed to update category status (${response.status})`,
        );
      }

      await fetchCategories();
    } catch (error) {
      console.error("Category status error:", error);

      setError(error.message || "Unable to update category status.");
    } finally {
      setStatusUpdatingId(null);
    }
  };

  // =========================================================
  // CANCEL EDIT
  // =========================================================

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setError("");
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="category-page">
        <div className="category-loading">
          <div className="category-loader"></div>

          <p>Loading service categories...</p>
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN PAGE
  // =========================================================

  return (
    <div className="category-page">
      <div className="category-container">
        {/* Header */}

        <div className="category-header">
          <span>HomeEase</span>

          <h1>Service Categories</h1>

          <p>
            Create and manage the services available on the HomeEase platform.
          </p>
        </div>

        {/* Error */}

        {error && <div className="category-error">{error}</div>}

        {/* Add / Edit Form */}

        <div className="category-form-card">
          <h2>
            {editingId ? "Edit Service Category" : "Add Service Category"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="category-input-group">
              <label htmlFor="category-name">Category Name</label>

              <input
                id="category-name"
                type="text"
                placeholder="Example: Plumbing"
                value={name}
                maxLength={100}
                disabled={saving}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="category-input-group">
              <label htmlFor="category-description">Description</label>

              <textarea
                id="category-description"
                placeholder="Describe this service category"
                value={description}
                maxLength={500}
                disabled={saving}
                rows={3}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <div className="category-form-actions">
              <button
                type="submit"
                className="category-save-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Category"
                    : "Add Category"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="category-cancel-button"
                  disabled={saving}
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Category List */}

        <div className="category-list-card">
          <div className="category-list-header">
            <h2>All Service Categories</h2>

            <span>
              {categories.length} categor
              {categories.length === 1 ? "y" : "ies"}
            </span>
          </div>

          {categories.length === 0 ? (
            <div className="category-empty">
              <div className="category-empty-icon">+</div>

              <h3>No categories yet</h3>

              <p>Add your first service category above.</p>
            </div>
          ) : (
            <div className="category-list">
              {categories.map((category) => (
                <div className="category-item" key={category.categoryId}>
                  <div className="category-info">
                    <div className="category-icon">
                      {category.name?.charAt(0)?.toUpperCase() || "S"}
                    </div>

                    <div>
                      <h3>{category.name}</h3>

                      <p>{category.description || "No description provided"}</p>

                      <span
                        className={
                          category.active
                            ? "category-active"
                            : "category-inactive"
                        }
                      >
                        {category.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>

                  <div className="category-actions">
                    <button
                      className="category-edit-button"
                      disabled={
                        saving ||
                        deletingId === category.categoryId ||
                        statusUpdatingId === category.categoryId
                      }
                      onClick={() => handleEdit(category)}
                    >
                      Edit
                    </button>

                    <button
                      className="category-status-button"
                      disabled={
                        saving ||
                        deletingId === category.categoryId ||
                        statusUpdatingId === category.categoryId
                      }
                      onClick={() =>
                        handleStatusChange(
                          category.categoryId,
                          !category.active,
                        )
                      }
                    >
                      {statusUpdatingId === category.categoryId
                        ? "Updating..."
                        : category.active
                          ? "Deactivate"
                          : "Activate"}
                    </button>

                    <button
                      className="category-delete-button"
                      disabled={
                        saving ||
                        deletingId === category.categoryId ||
                        statusUpdatingId === category.categoryId
                      }
                      onClick={() => handleDelete(category.categoryId)}
                    >
                      {deletingId === category.categoryId
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ServiceCategoryManagement;

