# User vs Admin Access Control - NexSales Dashboard

## 📊 Overview

This document outlines the differences between **User** and **Admin** roles in the NexSales Enterprise Dashboard, detailing the role-based access control (RBAC) implementation.

---

## 🔐 Authentication & Roles

### Demo Accounts

#### Admin Account

- **Email**: `admin@nexsales.com`
- **Password**: `admin123`
- **Full Permissions**: Create, Read, Update, Delete (CRUD)

#### User Account

- **Email**: `user@nexsales.com`
- **Password**: `user123`
- **Limited Permissions**: Read-Only access

---

## 📋 Feature Access Matrix

| Feature                        | Admin | User | Implementation                          |
| ------------------------------ | ----- | ---- | --------------------------------------- |
| **View Product List**          | ✅    | ✅   | Both can access `/dashboard`            |
| **Search Products**            | ✅    | ✅   | Global search by name/SKU               |
| **Filter by Category**         | ✅    | ✅   | Client-side filtering                   |
| **Sort Products**              | ✅    | ✅   | Sort by name, price, quantity, category |
| **Toggle Sort Order**          | ✅    | ✅   | Ascending/Descending toggle             |
| **View Product Status**        | ✅    | ✅   | In Stock / Out of Stock badge           |
| **Edit Product**               | ✅    | ❌   | Admin-only: Modal with form validation  |
| **Delete Product**             | ✅    | ❌   | Admin-only: HOC `withRole` protection   |
| **View Total Inventory Value** | ✅    | ❌   | Admin-only stat card                    |
| **View In Stock Count**        | ❌    | ✅   | User-only stat card                     |
| **Access Analytics Dashboard** | ✅    | ❌   | Protected route + hidden nav link       |
| **Simulate Crash**             | ✅    | ❌   | Admin-only on Analytics page            |

---

## 🎨 UI Differences

### Page Title

- **Admin**: "Inventory Management"
- **User**: "Product Viewer"

### Role Badge

- **Admin**: 🤴 Admin Mode (Green background: `#10b981`)
- **User**: 👤 User Mode (Blue background: `#3b82f6`)

### Sidebar Navigation

- **Admin**:
  - 📦 Inventory
  - 📊 Analytics
- **User**:
  - 📦 Products
  - ~~📊 Analytics~~ (Hidden)

### Statistics Cards

- **Admin Shows**:

  1. Total Products
  2. Filtered Results
  3. **Total Inventory Value** (calculated from price × quantity)

- **User Shows**:
  1. Total Products
  2. Filtered Results
  3. **In Stock Items** (count of products with quantity > 0)

### Data Table Columns

#### Admin View

| SKU                                       | Name | Category | Price | Quantity | **Status** | **Actions** |
| ----------------------------------------- | ---- | -------- | ----- | -------- | ---------- | ----------- |
| All columns visible + Edit/Delete buttons |

#### User View

| SKU                           | Name | Category | Price | Quantity | **Status** |
| ----------------------------- | ---- | -------- | ----- | -------- | ---------- |
| No Actions column (read-only) |

---

## 🔧 Technical Implementation

### 1. Protected Routes

```jsx
// Admin-only route wrapper
function AdminRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const role = useSelector((state) => state.auth.role);

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (role !== "admin") return <Navigate to="/dashboard" />;

  return children;
}

// Applied to Analytics route
<Route path="analytics" element={<AdminRoute>...</AdminRoute>} />;
```

### 2. Conditional Rendering

```jsx
// In InventoryPage.jsx
const isAdmin = role === 'admin';

// Title
<h1>{isAdmin ? 'Inventory Management' : 'Product Viewer'}</h1>

// Stats
{isAdmin ? (
  <div>Total Inventory Value: ${totalValue}</div>
) : (
  <div>In Stock Items: {inStockCount}</div>
)}

// Actions column
{isAdmin && (
  <DataTable.Column header="Actions" ... />
)}

// Modals
{isAdmin && editingProduct && <EditProductModal ... />}
```

### 3. Higher-Order Component (HOC)

```jsx
// withRole.jsx
function withRole(Component, requiredRole) {
  return function WithRoleComponent(props) {
    const role = useSelector((state) => state.auth.role);
    if (role !== requiredRole) return null;
    return <Component {...props} />;
  };
}

// Usage in InventoryRow.jsx
const DeleteButton = withRole(DeleteButtonBase, "admin");
// Only renders for admin users
```

### 4. Navigation Control

```jsx
// Sidebar.jsx
<NavLink to="/dashboard">
  📦 {role === "admin" ? "Inventory" : "Products"}
</NavLink>;

{
  role === "admin" && <NavLink to="/analytics">📊 Analytics</NavLink>;
}
```

---

## 📊 Performance Optimization

Both User and Admin interfaces implement the same performance optimizations:

### 1. **useMemo** for Filtering

```jsx
const filteredProducts = useMemo(() => {
  // Filter by search term
  // Filter by category
  // Sort by selected field and order
  return filtered;
}, [allProducts, searchTerm, categoryFilter, sortBy, sortOrder]);
```

### 2. **React.memo** for Row Rendering

```jsx
const InventoryRow = memo(({ product, onEdit, onDelete, role }) => {
  // Only re-renders when props change
  // Critical for 100+ rows per page
});
```

### 3. **useCallback** for Event Handlers

```jsx
const handleEdit = useCallback((product) => {
  setEditingProduct(product);
}, []);

const handleDelete = useCallback((product) => {
  setDeletingProduct(product);
}, []);
```

### 4. **Pagination**

- Displays 100 products per page
- Total pages calculated dynamically
- Smooth scroll to top on page change

---

## 🧪 Testing Role-Based Access

### Test 1: User Cannot Access Analytics

1. Login as User (`user@nexsales.com` / `user123`)
2. Verify sidebar does NOT show "Analytics" link
3. Manually navigate to `/analytics` in URL
4. **Expected**: Redirect to `/dashboard`

### Test 2: User Cannot Edit/Delete

1. Login as User
2. Navigate to Inventory page
3. **Expected**: No "Actions" column in table
4. **Expected**: No Edit/Delete modals can open

### Test 3: Admin Has Full Access

1. Login as Admin (`admin@nexsales.com` / `admin123`)
2. Verify sidebar shows both "Inventory" and "Analytics"
3. Navigate to Inventory page
4. **Expected**: "Actions" column with Edit/Delete buttons
5. Click Edit button
6. **Expected**: Modal opens with form
7. Navigate to Analytics
8. **Expected**: Charts and "Simulate Crash" button visible

### Test 4: Different Statistics

1. Login as User
   - **Expected**: Stat card shows "In Stock Items"
2. Logout and login as Admin
   - **Expected**: Stat card shows "Total Inventory Value"

---

## 🎯 Access Control Checklist

### ✅ Implemented Controls

- [x] Authentication required for all routes
- [x] Role stored in Redux on login
- [x] Analytics route protected with AdminRoute wrapper
- [x] Sidebar navigation conditional on role
- [x] Edit/Delete buttons hidden for User
- [x] Modal access restricted to Admin
- [x] Different stat cards based on role
- [x] Page title changes based on role
- [x] Role badge displays current mode
- [x] HOC protects admin-only components

### 🔒 Security Notes

**Client-Side Protection Only**: Current implementation uses client-side role checking. In a production environment, all mutations (create, update, delete) must also be validated on the server/API level.

**Recommended Server-Side Implementation**:

```javascript
// Backend API example
router.put(
  "/products/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateProduct
);
router.delete(
  "/products/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteProduct
);
```

---

## 📝 User Experience Summary

### Admin Experience

1. Login with admin credentials
2. See "🤴 Admin Mode" badge
3. Access full inventory management with CRUD operations
4. View analytics dashboard with charts
5. See total inventory value calculations
6. Test error boundaries with crash simulation

### User Experience

1. Login with user credentials
2. See "👤 User Mode" badge
3. Browse product catalog (read-only)
4. Use search, filter, and sort features
5. View product status (In Stock/Out of Stock)
6. See in-stock item count statistics
7. NO access to:
   - Edit product details
   - Delete products
   - Analytics dashboard
   - Admin-only features

---

## 🚀 Future Enhancements

Potential improvements for role-based access:

1. **More Roles**: Add "Manager", "Viewer", "Editor" roles
2. **Granular Permissions**: Product-level permissions (can edit, can view)
3. **Audit Logging**: Track who changed what and when
4. **Role Management UI**: Admin page to assign roles
5. **Bulk Operations**: Admin bulk edit/delete (User cannot)
6. **Export Data**: Admin can export CSV/Excel, User cannot
7. **Price Visibility**: Hide pricing from certain user types
8. **Territory-Based**: Users only see products in their region

---

## 📖 Related Files

- **Role Logic**: `src/features/auth/authSlice.js`
- **Protected Routes**: `src/App.jsx` (AdminRoute component)
- **Inventory UI**: `src/pages/InventoryPage.jsx`
- **Sidebar Navigation**: `src/components/Sidebar.jsx`
- **HOC Implementation**: `src/hoc/withRole.jsx`
- **Row Component**: `src/components/InventoryRow.jsx`

---

**Last Updated**: December 9, 2025  
**Version**: 2.0.0  
**Author**: Student ID 23521084
