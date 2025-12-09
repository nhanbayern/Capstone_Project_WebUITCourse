import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInventory,
  selectInventoryLoading,
} from "../features/inventory/inventorySlice";

/**
 * CUSTOM HOOK: useFetchInventory
 * Encapsulates the logic for fetching inventory data
 * Demonstrates advanced React pattern for reusable data fetching
 */
function useFetchInventory() {
  const dispatch = useDispatch();
  const loading = useSelector(selectInventoryLoading);
  const products = useSelector((state) => state.inventory.ids);

  useEffect(() => {
    // Only fetch if we don't have products and we're not already loading
    if (products.length === 0 && !loading) {
      console.log("📦 Fetching 5,000 products...");
      dispatch(fetchInventory());
    }
  }, [dispatch, products.length, loading]);

  return { loading };
}

export default useFetchInventory;
