import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
} from "@reduxjs/toolkit";

// Create Entity Adapter for normalized state management
const inventoryAdapter = createEntityAdapter({
  selectId: (product) => product.id,
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

// Mock API function - simulates 5000+ products with 2s delay
const mockFetchInventory = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const products = [];
      for (let i = 1; i <= 5000; i++) {
        products.push({
          id: i,
          name: `Product ${i}`,
          price: parseFloat((Math.random() * 1000 + 10).toFixed(2)),
          quantity: Math.floor(Math.random() * 500) + 1,
          category: ["Electronics", "Clothing", "Food", "Books", "Toys"][
            Math.floor(Math.random() * 5)
          ],
          sku: `SKU-${String(i).padStart(5, "0")}`,
        });
      }
      resolve(products);
    }, 2000); // 2 second delay
  });
};

// Async thunk for fetching inventory
export const fetchInventory = createAsyncThunk(
  "inventory/fetchInventory",
  async () => {
    const products = await mockFetchInventory();
    return products;
  }
);

const inventorySlice = createSlice({
  name: "inventory",
  initialState: inventoryAdapter.getInitialState({
    loading: false,
    error: null,
  }),
  reducers: {
    productAdded: inventoryAdapter.addOne,
    productUpdated: inventoryAdapter.updateOne,
    productRemoved: inventoryAdapter.removeOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        inventoryAdapter.setAll(state, action.payload);
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { productAdded, productUpdated, productRemoved } =
  inventorySlice.actions;

// Export adapter selectors
export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectIds: selectProductIds,
} = inventoryAdapter.getSelectors((state) => state.inventory);

// Memoized selector for total inventory value
export const selectTotalInventoryValue = createSelector(
  [selectAllProducts],
  (products) => {
    console.log("🧮 Calculating total inventory value...");
    return products.reduce((total, product) => {
      return total + product.price * product.quantity;
    }, 0);
  }
);

// Selector for filtered products (will be used with useMemo in component)
export const selectInventoryLoading = (state) => state.inventory.loading;
export const selectInventoryError = (state) => state.inventory.error;

export default inventorySlice.reducer;
