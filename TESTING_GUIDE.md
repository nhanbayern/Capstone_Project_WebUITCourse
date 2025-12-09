# Testing Guide - Role-Based Access Control

Complete testing checklist for verifying Admin vs User role differences in the NexSales Dashboard.

---

## 🧪 Test Environment Setup

### Prerequisites

```powershell
cd Capstone_Project
npm install
npm run dev
```

Open browser at: `http://localhost:5173/`

### Test Accounts

- **Admin**: `admin@nexsales.com` / `admin123`
- **User**: `user@nexsales.com` / `user123`

---

## ✅ Test Cases

### Test Suite 1: Authentication & Navigation

#### TC-001: Admin Login

**Steps**:

1. Navigate to login page
2. Enter email: `admin@nexsales.com`
3. Enter password: `admin123`
4. Click "Sign In"

**Expected Results**:

- ✅ Redirect to `/dashboard`
- ✅ Header shows "Inventory Management"
- ✅ Role badge shows "🤴 Admin Mode" (green background)
- ✅ Sidebar displays:
  - 📦 Inventory
  - 📊 Analytics
- ✅ User info shows "Administrator"

**Status**: [ ] Pass [ ] Fail

---

#### TC-002: User Login

**Steps**:

1. Navigate to login page
2. Enter email: `user@nexsales.com`
3. Enter password: `user123`
4. Click "Sign In"

**Expected Results**:

- ✅ Redirect to `/dashboard`
- ✅ Header shows "Product Viewer"
- ✅ Role badge shows "👤 User Mode" (blue background)
- ✅ Sidebar displays:
  - 📦 Products
  - ❌ Analytics link is HIDDEN
- ✅ User info shows "User"

**Status**: [ ] Pass [ ] Fail

---

#### TC-003: User Attempts to Access Analytics

**Steps**:

1. Login as User
2. Manually type URL: `http://localhost:5173/analytics`
3. Press Enter

**Expected Results**:

- ✅ Immediately redirected back to `/dashboard`
- ✅ Cannot access Analytics page
- ✅ Toast message may appear (optional)

**Status**: [ ] Pass [ ] Fail

---

#### TC-004: Admin Accesses Analytics

**Steps**:

1. Login as Admin
2. Click "📊 Analytics" in sidebar

**Expected Results**:

- ✅ Navigate to `/analytics`
- ✅ Page displays 4 charts:
  - Products by Category (Pie Chart)
  - Total Value by Category (Bar Chart)
  - Top 10 Products (Horizontal Bar)
  - Price Distribution (Line Chart)
- ✅ "🔥 Simulate Crash" button visible
- ✅ Statistics cards show data

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 2: Inventory Page UI

#### TC-005: Admin Statistics Cards

**Steps**:

1. Login as Admin
2. Navigate to Inventory page

**Expected Results**:

- ✅ Three stat cards visible:
  1. **Total Products**: Shows 5,000+
  2. **Filtered Results**: Shows current filter count
  3. **Total Inventory Value**: Shows dollar amount (e.g., $5,234,567.89)

**Status**: [ ] Pass [ ] Fail

---

#### TC-006: User Statistics Cards

**Steps**:

1. Login as User
2. Navigate to Product Viewer page

**Expected Results**:

- ✅ Three stat cards visible:
  1. **Total Products**: Shows 5,000+
  2. **Filtered Results**: Shows current filter count
  3. **In Stock Items**: Shows count of products with quantity > 0 (NO dollar value)

**Status**: [ ] Pass [ ] Fail

---

#### TC-007: Admin Table Columns

**Steps**:

1. Login as Admin
2. Scroll to data table

**Expected Results**:

- ✅ Table has 7 columns:
  1. SKU
  2. Name
  3. Category
  4. Price
  5. Quantity
  6. **Status** (In Stock / Out of Stock badge)
  7. **Actions** (Edit and Delete buttons)

**Status**: [ ] Pass [ ] Fail

---

#### TC-008: User Table Columns

**Steps**:

1. Login as User
2. Scroll to data table

**Expected Results**:

- ✅ Table has 6 columns:
  1. SKU
  2. Name
  3. Category
  4. Price
  5. Quantity
  6. **Status** (In Stock / Out of Stock badge)
- ❌ **NO Actions column** (read-only mode)

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 3: Product Editing (Admin Only)

#### TC-009: Admin Can Edit Products

**Steps**:

1. Login as Admin
2. Find any product row
3. Click "Edit" button

**Expected Results**:

- ✅ Modal opens with title "Edit Product: [SKU]"
- ✅ Form fields populated with current values:
  - Product Name
  - Category (dropdown)
  - Price
  - Quantity
- ✅ Can modify values
- ✅ Click "Save Changes"
- ✅ Product updates in table
- ✅ Toast notification: "Product [SKU] updated successfully!"

**Status**: [ ] Pass [ ] Fail

---

#### TC-010: User Cannot Edit Products

**Steps**:

1. Login as User
2. Inspect data table

**Expected Results**:

- ✅ No "Edit" buttons visible anywhere
- ✅ Cannot open edit modal
- ✅ Products are read-only

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 4: Product Deletion (Admin Only)

#### TC-011: Admin Can Delete Products

**Steps**:

1. Login as Admin
2. Find any product row
3. Click "Delete" button

**Expected Results**:

- ✅ Confirmation modal opens
- ✅ Shows product details (SKU, Name, Price)
- ✅ Warning: "This action cannot be undone"
- ✅ Two buttons: "Cancel" and "Delete Product"
- ✅ Click "Delete Product"
- ✅ Product removed from table
- ✅ Toast notification: "Product [SKU] deleted successfully!"
- ✅ Total Products count decreases by 1

**Status**: [ ] Pass [ ] Fail

---

#### TC-012: User Cannot Delete Products (HOC Test)

**Steps**:

1. Login as User
2. Inspect data table rows
3. Open browser DevTools → React DevTools (if available)

**Expected Results**:

- ✅ No "Delete" buttons visible in any row
- ✅ `withRole` HOC returns `null` for User role
- ✅ Cannot trigger delete action

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 5: Filtering & Sorting (Both Roles)

#### TC-013: Admin Search Functionality

**Steps**:

1. Login as Admin
2. Type "Product 1" in search box
3. Observe filtered results

**Expected Results**:

- ✅ Table updates to show matching products
- ✅ "Filtered Results" stat updates
- ✅ Console log: "🔄 Filtering and sorting products..."
- ✅ Performance: No lag with 5000+ products

**Status**: [ ] Pass [ ] Fail

---

#### TC-014: User Search Functionality

**Steps**:

1. Login as User
2. Type "Electronics" in search box
3. Observe filtered results

**Expected Results**:

- ✅ Same behavior as Admin (no restrictions)
- ✅ Table updates instantly
- ✅ Filtered Results stat updates
- ✅ Performance optimized with useMemo

**Status**: [ ] Pass [ ] Fail

---

#### TC-015: Category Filter (Both Roles)

**Steps**:

1. Login as any role
2. Select "Electronics" from category dropdown
3. Observe results

**Expected Results**:

- ✅ Only Electronics products shown
- ✅ Works identically for Admin and User
- ✅ Filtered Results stat updates

**Status**: [ ] Pass [ ] Fail

---

#### TC-016: Sort with Ascending/Descending Toggle

**Steps**:

1. Login as any role
2. Select "Sort by Price"
3. Click "↑ Ascending" button
4. Observe: Lowest prices first
5. Click "↓ Descending" button
6. Observe: Highest prices first

**Expected Results**:

- ✅ Toggle button changes icon (↑/↓)
- ✅ Sort order updates correctly
- ✅ Works for Name, Price, Quantity, Category
- ✅ Performance optimized (no full re-render)

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 6: Status Badge Display (Both Roles)

#### TC-017: In Stock Badge

**Steps**:

1. Login as any role
2. Find product with Quantity > 0

**Expected Results**:

- ✅ Status column shows green badge
- ✅ Text: "In Stock"
- ✅ Background: Light green (#d1fae5)
- ✅ Text color: Dark green (#065f46)

**Status**: [ ] Pass [ ] Fail

---

#### TC-018: Out of Stock Badge

**Steps**:

1. Login as Admin
2. Edit a product to set Quantity = 0
3. Save changes
4. Observe status badge

**Expected Results**:

- ✅ Status badge changes to red
- ✅ Text: "Out of Stock"
- ✅ Background: Light red (#fee2e2)
- ✅ Text color: Dark red (#991b1b)

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 7: Performance Verification

#### TC-019: useMemo Console Logs

**Steps**:

1. Login as any role
2. Open DevTools → Console
3. Change search term
4. Change category filter
5. Click unrelated button (e.g., pagination)

**Expected Results**:

- ✅ Console shows "🔄 Filtering and sorting products..." only when filters/sort change
- ❌ Should NOT log when clicking pagination
- ✅ Proves useMemo is working

**Status**: [ ] Pass [ ] Fail

---

#### TC-020: React.memo Row Rendering

**Steps**:

1. Login as any role
2. Open Console
3. Type in search box
4. Observe console logs

**Expected Results**:

- ✅ Logs like "🔄 Rendering row for product: SKU00001"
- ✅ Only NEW rows log (not all 100 rows)
- ✅ Proves React.memo prevents unnecessary re-renders

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 8: Pagination (Both Roles)

#### TC-021: Pagination Navigation

**Steps**:

1. Login as any role
2. Observe current page: Page 1 of X
3. Click "Next" button
4. Observe page 2 loads
5. Click page number "3"
6. Click "Previous"

**Expected Results**:

- ✅ Page changes correctly
- ✅ URL updates (optional)
- ✅ Smooth scroll to top
- ✅ Current page highlighted (green background)
- ✅ Previous/Next disabled at boundaries

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 9: Responsive Design

#### TC-022: Mobile View - Admin

**Steps**:

1. Login as Admin
2. Open DevTools (F12)
3. Toggle Device Toolbar (Ctrl+Shift+M)
4. Select "iPhone 12 Pro"

**Expected Results**:

- ✅ Sidebar hidden initially
- ✅ Hamburger menu button visible
- ✅ Click hamburger → sidebar slides in
- ✅ Click outside → sidebar closes
- ✅ All features accessible on mobile

**Status**: [ ] Pass [ ] Fail

---

#### TC-023: Mobile View - User

**Steps**:

1. Login as User
2. Switch to mobile view
3. Open hamburger menu

**Expected Results**:

- ✅ Sidebar shows only "📦 Products" link
- ✅ No Analytics link visible
- ✅ Logout button accessible

**Status**: [ ] Pass [ ] Fail

---

### Test Suite 10: Error Boundary (Admin Only)

#### TC-024: Simulate Crash on Analytics

**Steps**:

1. Login as Admin
2. Navigate to Analytics
3. Click "🔥 Simulate Crash" button

**Expected Results**:

- ✅ Error boundary catches error
- ✅ ErrorFallback component displays
- ✅ Shows error message
- ✅ "Try Again" button visible
- ✅ Click "Try Again" → redirects to dashboard
- ✅ App recovers without full refresh

**Status**: [ ] Pass [ ] Fail

---

## 📊 Test Summary Template

### Test Execution Date: ****\_\_\_****

### Tester Name: ****\_\_\_****

### Browser: ****\_\_\_****

### Screen Resolution: ****\_\_\_****

| Test Suite                 | Total Tests | Passed | Failed | Notes |
| -------------------------- | ----------- | ------ | ------ | ----- |
| Suite 1: Auth & Navigation | 4           |        |        |       |
| Suite 2: Inventory UI      | 4           |        |        |       |
| Suite 3: Editing           | 2           |        |        |       |
| Suite 4: Deletion          | 2           |        |        |       |
| Suite 5: Filtering/Sorting | 4           |        |        |       |
| Suite 6: Status Badges     | 2           |        |        |       |
| Suite 7: Performance       | 2           |        |        |       |
| Suite 8: Pagination        | 1           |        |        |       |
| Suite 9: Responsive        | 2           |        |        |       |
| Suite 10: Error Boundary   | 1           |        |        |       |
| **TOTAL**                  | **24**      |        |        |       |

---

## 🐛 Bug Report Template

### Bug ID: BUG-XXX

**Severity**: [ ] Critical [ ] High [ ] Medium [ ] Low

**Summary**: Brief description

**Steps to Reproduce**:

1.
2.
3.

**Expected Behavior**:

**Actual Behavior**:

**Screenshots**: (attach if applicable)

**Environment**:

- Browser:
- OS:
- Role: Admin / User

---

## ✅ Final Verification Checklist

Before marking testing complete, verify:

- [ ] Both Admin and User accounts can login
- [ ] User CANNOT access `/analytics` URL
- [ ] User does NOT see Edit/Delete buttons
- [ ] Admin sees all CRUD operations
- [ ] Statistics cards differ between roles
- [ ] Sidebar navigation differs between roles
- [ ] Page titles differ ("Inventory Management" vs "Product Viewer")
- [ ] Role badges display correctly
- [ ] All filtering/sorting works for both roles
- [ ] Status badges render correctly
- [ ] Pagination works smoothly
- [ ] Mobile responsive behavior works
- [ ] Error boundary catches crashes (Admin only)
- [ ] No console errors in DevTools
- [ ] Performance optimizations working (check console logs)

---

**Testing Complete**: [ ] Yes [ ] No  
**Ready for Deployment**: [ ] Yes [ ] No  
**Sign-off**: ****\_\_\_****  
**Date**: ****\_\_\_****
