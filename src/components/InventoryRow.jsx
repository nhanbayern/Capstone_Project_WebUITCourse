import React, { memo } from "react";
import withRole from "../hoc/withRole";

/**
 * PERFORMANCE OPTIMIZATION: React.memo
 * This component only re-renders when its props change
 * With 100+ rows per page, this prevents unnecessary re-renders
 */
const InventoryRow = memo(({ product, onEdit, onDelete, role }) => {
  console.log(`🔄 Rendering row for product: ${product.sku}`);

  return (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <button
        onClick={() => onEdit(product)}
        style={{
          padding: "0.375rem 0.75rem",
          backgroundColor: "#10b981",
          color: "white",
          border: "none",
          borderRadius: "0.375rem",
          cursor: "pointer",
          fontSize: "0.875rem",
        }}
      >
        Edit
      </button>

      {/* HOC Pattern: This button only appears for admin */}
      <DeleteButton product={product} onDelete={onDelete} role={role} />
    </div>
  );
});

// Base Delete Button
const DeleteButtonBase = ({ product, onDelete }) => {
  return (
    <button
      onClick={() => onDelete(product)}
      style={{
        padding: "0.375rem 0.75rem",
        backgroundColor: "#ef4444",
        color: "white",
        border: "none",
        borderRadius: "0.375rem",
        cursor: "pointer",
        fontSize: "0.875rem",
      }}
    >
      Delete
    </button>
  );
};

// HOC: Wrap Delete button with role protection
const DeleteButton = withRole(DeleteButtonBase, "admin");

InventoryRow.displayName = "InventoryRow";

export default InventoryRow;
