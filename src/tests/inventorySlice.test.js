import { describe, it, expect } from "vitest";
import inventoryReducer, {
  productAdded,
  productUpdated,
  productRemoved,
  selectAllProducts,
  selectProductById,
  selectTotalInventoryValue,
} from "../features/inventory/inventorySlice";

/**
 * UNIT TESTS: Inventory Slice
 * Tests Redux state management for inventory
 * Verifies reducers and selectors work correctly
 */

describe("inventorySlice", () => {
  const initialState = {
    ids: ["1", "2"],
    entities: {
      1: {
        id: "1",
        name: "Product 1",
        sku: "SKU001",
        price: 100,
        quantity: 10,
        category: "Electronics",
      },
      2: {
        id: "2",
        name: "Product 2",
        sku: "SKU002",
        price: 50,
        quantity: 20,
        category: "Clothing",
      },
    },
    loading: false,
    error: null,
  };

  it("should handle initial state", () => {
    expect(inventoryReducer(undefined, { type: "unknown" })).toEqual({
      ids: [],
      entities: {},
      loading: false,
      error: null,
    });
  });

  it("should handle productAdded", () => {
    const newProduct = {
      id: "3",
      name: "Product 3",
      sku: "SKU003",
      price: 75,
      quantity: 15,
      category: "Books",
    };

    const actual = inventoryReducer(initialState, productAdded(newProduct));

    expect(actual.ids).toContain("3");
    expect(actual.entities["3"]).toEqual(newProduct);
  });

  it("should handle productUpdated", () => {
    const update = {
      id: "1",
      changes: {
        price: 150,
        quantity: 5,
      },
    };

    const actual = inventoryReducer(initialState, productUpdated(update));

    expect(actual.entities["1"].price).toBe(150);
    expect(actual.entities["1"].quantity).toBe(5);
    expect(actual.entities["1"].name).toBe("Product 1"); // Unchanged
  });

  it("should handle productRemoved", () => {
    const actual = inventoryReducer(initialState, productRemoved("1"));

    expect(actual.ids).not.toContain("1");
    expect(actual.entities["1"]).toBeUndefined();
  });

  describe("Selectors", () => {
    const mockState = {
      inventory: initialState,
    };

    it("selectAllProducts should return all products", () => {
      const products = selectAllProducts(mockState);
      expect(products).toHaveLength(2);
      expect(products[0].id).toBe("1");
      expect(products[1].id).toBe("2");
    });

    it("selectProductById should return specific product", () => {
      const product = selectProductById(mockState, "1");
      expect(product).toEqual(initialState.entities["1"]);
    });

    it("selectTotalInventoryValue should calculate total value correctly", () => {
      // Product 1: $100 * 10 = $1000
      // Product 2: $50 * 20 = $1000
      // Total: $2000
      const totalValue = selectTotalInventoryValue(mockState);
      expect(totalValue).toBe(2000);
    });

    it("selectTotalInventoryValue should return 0 for empty inventory", () => {
      const emptyState = {
        inventory: {
          ids: [],
          entities: {},
          loading: false,
          error: null,
        },
      };
      const totalValue = selectTotalInventoryValue(emptyState);
      expect(totalValue).toBe(0);
    });
  });
});
