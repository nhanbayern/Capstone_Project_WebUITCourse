import React, { useState, useMemo, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  selectAllProducts,
  selectInventoryLoading,
} from "../features/inventory/inventorySlice";
import useFetchInventory from "../hooks/useFetchInventory";
import DataTable from "../components/DataTable";
import LoadingSpinner from "../components/LoadingSpinner";

/**
 * USER PRODUCT VIEWER PAGE
 * Read-only interface for standard users to browse product inventory
 * No edit/delete capabilities - view, search, filter, and sort only
 */
function UserProductViewer() {
  // Custom hook to fetch inventory
  useFetchInventory();

  const allProducts = useSelector(selectAllProducts);
  const loading = useSelector(selectInventoryLoading);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 100;

  // PERFORMANCE OPTIMIZATION: useMemo for filtered and sorted products
  const filteredProducts = useMemo(() => {
    console.log("🔄 [USER] Filtering and sorting products...");

    let filtered = allProducts;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.sku.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (categoryFilter !== "all") {
      filtered = filtered.filter(
        (product) => product.category === categoryFilter
      );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "price":
          comparison = a.price - b.price;
          break;
        case "quantity":
          comparison = a.quantity - b.quantity;
          break;
        case "category":
          comparison = a.category.localeCompare(b.category);
          break;
        default:
          return 0;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [allProducts, searchTerm, categoryFilter, sortBy, sortOrder]);

  // Pagination
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Calculate in-stock items
  const inStockCount = useMemo(() => {
    return allProducts.filter((p) => p.quantity > 0).length;
  }, [allProducts]);

  if (loading) {
    return <LoadingSpinner message="Loading product catalog..." />;
  }

  return (
    <div>
      {/* Header with User Badge */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: "700", margin: 0 }}>
          Product Catalog
        </h1>
        <div
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#3b82f6",
            color: "white",
            borderRadius: "0.5rem",
            fontWeight: "600",
            fontSize: "0.875rem",
          }}
        >
          👤 User Mode
        </div>
      </div>

      {/* Stats - User View */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">
            {allProducts.length.toLocaleString()}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Filtered Results</div>
          <div className="stat-value">
            {filteredProducts.length.toLocaleString()}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">In Stock Items</div>
          <div className="stat-value">{inStockCount.toLocaleString()}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Search & Filter</h2>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search by name or SKU..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Food">Food</option>
            <option value="Books">Books</option>
            <option value="Toys">Toys</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setSortOrder("asc");
            }}
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
            <option value="quantity">Sort by Quantity</option>
            <option value="category">Sort by Category</option>
          </select>

          <button
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
            style={{
              padding: "0.625rem 1rem",
              backgroundColor: "#f3f4f6",
              border: "1px solid #d1d5db",
              borderRadius: "0.5rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontWeight: "500",
            }}
          >
            {sortOrder === "asc" ? "↑ Ascending" : "↓ Descending"}
          </button>
        </div>
      </div>

      {/* Data Table - Read Only */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            Products (Page {currentPage} of {totalPages})
          </h2>
          <p
            style={{
              fontSize: "0.875rem",
              color: "#6b7280",
              marginTop: "0.25rem",
            }}
          >
            📖 Read-only view - Contact admin to modify products
          </p>
        </div>

        <DataTable data={paginatedProducts}>
          <DataTable.Column header="SKU" field="sku" />
          <DataTable.Column header="Name" field="name" />
          <DataTable.Column header="Category" field="category" />
          <DataTable.Column
            header="Price"
            field="price"
            render={(value) => `$${value.toFixed(2)}`}
          />
          <DataTable.Column header="Quantity" field="quantity" />
          <DataTable.Column
            header="Status"
            field="status"
            render={(_, product) => (
              <span
                style={{
                  padding: "0.25rem 0.75rem",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: "600",
                  backgroundColor: product.quantity > 0 ? "#d1fae5" : "#fee2e2",
                  color: product.quantity > 0 ? "#065f46" : "#991b1b",
                }}
              >
                {product.quantity > 0 ? "✓ In Stock" : "✗ Out of Stock"}
              </span>
            )}
          />
        </DataTable>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  style={{
                    backgroundColor:
                      currentPage === pageNum
                        ? "var(--primary-green)"
                        : "white",
                    color:
                      currentPage === pageNum ? "white" : "var(--text-dark)",
                  }}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* User Info Banner */}
      <div
        className="card"
        style={{
          backgroundColor: "#eff6ff",
          borderColor: "#3b82f6",
          marginTop: "1.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontSize: "2rem" }}>ℹ️</span>
          <div>
            <h3 style={{ margin: 0, color: "#1e40af", fontSize: "1.125rem" }}>
              User Access Level
            </h3>
            <p style={{ margin: "0.5rem 0 0 0", color: "#1e3a8a" }}>
              You have read-only access to the product catalog. To request
              product updates, deletions, or to access advanced analytics,
              please contact your system administrator.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProductViewer;
