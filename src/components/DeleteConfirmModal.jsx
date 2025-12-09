import React from "react";
import { createPortal } from "react-dom";
import { useDispatch } from "react-redux";
import { productRemoved } from "../features/inventory/inventorySlice";
import { toast } from "react-toastify";

/**
 * REACT PORTAL: Delete Confirmation Modal
 * Simple confirmation dialog rendered via portal
 */
function DeleteConfirmModal({ product, onClose }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(productRemoved(product.id));
    toast.success(`Product ${product.sku} deleted successfully!`);
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal" style={{ maxWidth: "400px" }}>
        <div className="modal-header">
          <h2>Confirm Delete</h2>
          <button onClick={onClose} className="modal-close">
            ×
          </button>
        </div>

        <div style={{ padding: "1.5rem" }}>
          <p>Are you sure you want to delete this product?</p>
          <div
            style={{
              marginTop: "1rem",
              padding: "1rem",
              backgroundColor: "#f9fafb",
              borderRadius: "0.5rem",
            }}
          >
            <p>
              <strong>SKU:</strong> {product.sku}
            </p>
            <p>
              <strong>Name:</strong> {product.name}
            </p>
            <p>
              <strong>Price:</strong> ${product.price.toFixed(2)}
            </p>
          </div>
          <p style={{ marginTop: "1rem", color: "#ef4444" }}>
            This action cannot be undone.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            style={{ backgroundColor: "#ef4444" }}
            className="btn-primary"
          >
            Delete Product
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modal-root")
  );
}

export default DeleteConfirmModal;
