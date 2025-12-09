# Setup Instructions - NexSales Enterprise Dashboard

Complete step-by-step guide to set up and run the project.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 16.0.0 or higher
  - Check version: `node --version`
  - Download: https://nodejs.org/
- **npm**: Version 8.0.0 or higher
  - Check version: `npm --version`
  - Comes with Node.js installation

---

## 🚀 Installation Steps

### Step 1: Navigate to Project Directory

Open PowerShell and navigate to the project folder:

```powershell
cd "d:\UIT_LEARNING_MATERIAL\01. Web_developments_MSIS207.Q14.CTTT\Lab\23521084_Lab05_WebDevelopments\Capstone_Project"
```

### Step 2: Install Dependencies

Install all required npm packages:

```powershell
npm install
```

This will install:

- React 18.3.1
- Redux Toolkit 2.2.1
- React Router 6.22.0
- Recharts 2.12.0
- Vitest 1.3.1
- And all other dependencies listed in `package.json`

**Note**: Installation may take 2-5 minutes depending on your internet connection.

---

## 🏃‍♂️ Running the Application

### Development Mode

Start the development server with hot module replacement (HMR):

```powershell
npm run dev
```

**Output:**

```
  VITE v5.1.4  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Access the application:**

- Open your browser
- Navigate to: `http://localhost:5173/`

**Features in development mode:**

- Hot Module Replacement (instant updates)
- Fast refresh for React components
- Detailed error messages
- Source maps for debugging

### Production Build

Build the application for production:

```powershell
npm run build
```

This creates an optimized build in the `dist/` folder.

Preview the production build:

```powershell
npm run preview
```

---

## 🧪 Running Tests

### Run All Tests Once

```powershell
npm test
```

### Run Tests in Watch Mode

Tests automatically re-run when files change:

```powershell
npm run test:watch
```

### Run Tests with Coverage Report

```powershell
npm run test:coverage
```

**Coverage report location:** `coverage/index.html`

---

## 📖 Using the Application

### Step 1: Login

1. Open `http://localhost:5173/` in your browser
2. You'll see the login page

**Demo Accounts:**

**Admin Account (Full Access):**

- Email: `admin@nexsales.com`
- Password: `admin123`
- Can view, edit, and delete all products

**User Account (Limited Access):**

- Email: `user@nexsales.com`
- Password: `user123`
- Can view and edit products (no delete permission)

### Step 2: Explore Inventory Page

After login, you'll be redirected to the Inventory Management page.

**Features to try:**

- 📊 View 5,000+ products with pagination
- 🔍 Search by product name or SKU
- 🏷️ Filter by category
- 📈 Sort by name, price, or quantity
- ✏️ Edit product details (click Edit button)
- 🗑️ Delete products (admin only)

**Performance Check:**

- Open browser DevTools (F12)
- Go to Console tab
- Look for messages like "🔄 Filtering and sorting products..."
- These only appear when filters change, not on every render (performance optimization!)

### Step 3: Explore Analytics Page

Click "Analytics" in the sidebar.

**Features:**

- 📊 4 different charts showing inventory insights
- 🔥 "Simulate Crash" button to test Error Boundary
- 💰 Total inventory value calculation

**Test Error Boundary:**

1. Click the red "🔥 Simulate Crash" button
2. Application will catch the error
3. Error Fallback UI will display
4. Click "Try Again" to recover

### Step 4: Test Responsive Design

**Desktop View (>768px):**

- Sidebar always visible on left
- Full-width data tables
- All features accessible

**Mobile View (<768px):**

- Hamburger menu button in top-left
- Collapsible sidebar
- Responsive tables
- Touch-friendly buttons

**To test:**

- Open DevTools (F12)
- Click "Toggle Device Toolbar" (Ctrl+Shift+M)
- Select different device sizes

---

## 🔍 Verifying Advanced Patterns

### 1. Performance Optimization

**Test React.memo:**

```powershell
# In browser console while on Inventory page:
1. Open Console (F12 → Console tab)
2. Type something in search box
3. Look for logs: "🔄 Rendering row for product: SKU00001"
4. Notice only filtered rows re-render, not all 100 rows
```

**Test useMemo:**

```powershell
# In browser console:
1. Change category filter
2. Look for: "🔄 Filtering and sorting products..."
3. Memo prevents recalculation when unrelated state changes
```

### 2. Compound Component Pattern

**DataTable usage:**

```jsx
<DataTable data={products}>
  <DataTable.Column header="Name" field="name" />
  <DataTable.Column header="Price" field="price" render={(v) => `$${v}`} />
</DataTable>
```

**Where to see:** `src/pages/InventoryPage.jsx` lines 115-130

### 3. HOC (Higher-Order Component)

**Test role-based rendering:**

```powershell
# As admin user:
1. Login with admin@nexsales.com
2. See Delete buttons on all products ✅

# As regular user:
1. Logout and login with user@nexsales.com
2. Delete buttons are hidden ❌
```

**Implementation:** `src/hoc/withRole.jsx`

### 4. React Portal

**Test modal rendering:**

```powershell
# In browser:
1. Click Edit button on any product
2. Open DevTools Elements tab (F12 → Elements)
3. Find <div id="modal-root">
4. Modal is rendered here, outside main app hierarchy!
```

### 5. Custom Hooks

**useFetchInventory hook:**

- Automatically fetches data on mount
- Only fetches once (checks if already loaded)
- Location: `src/hooks/useFetchInventory.js`

### 6. Lazy Loading

**Test code splitting:**

```powershell
# In browser:
1. Open Network tab (F12 → Network)
2. Click on "Analytics" in sidebar
3. Watch for new JS chunk being loaded
4. File name: "AnalyticsPage-[hash].js"
```

---

## 🐛 Troubleshooting

### Issue: `npm install` fails

**Solution:**

```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

### Issue: Port 5173 already in use

**Solution:**

```powershell
# Kill process using port 5173
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process

# Or use different port
npm run dev -- --port 3000
```

### Issue: Tests fail to run

**Solution:**

```powershell
# Ensure all test dependencies are installed
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom

# Run tests again
npm test
```

### Issue: White screen after login

**Check:**

1. Open Console (F12)
2. Look for errors
3. Most common: Missing `#modal-root` div

**Fix:** Ensure `index.html` has:

```html
<div id="root"></div>
<div id="modal-root"></div>
```

---

## 📂 File Structure Reference

```
Capstone_Project/
├── src/
│   ├── main.jsx              # Entry point, Redux Provider setup
│   ├── App.jsx               # Routes, lazy loading, Error Boundary
│   ├── components/           # Reusable UI components
│   ├── features/             # Redux slices (auth, inventory, ui)
│   ├── hoc/                  # Higher-Order Components
│   ├── hooks/                # Custom React hooks
│   ├── pages/                # Route components
│   ├── store/                # Redux store configuration
│   ├── styles/               # Global CSS
│   └── tests/                # Test files
├── public/                   # Static assets
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                 # Project documentation
```

---

## ✅ Verification Checklist

Before submission, verify:

- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts development server
- [ ] Login page loads at `http://localhost:5173/`
- [ ] Admin login works with demo credentials
- [ ] Inventory page shows 5,000+ products
- [ ] Search and filter functionality works
- [ ] Edit modal opens and closes correctly
- [ ] Delete button only visible for admin
- [ ] Analytics page loads with charts
- [ ] "Simulate Crash" triggers Error Boundary
- [ ] `npm test` passes all tests
- [ ] Mobile responsive layout works
- [ ] No console errors in browser DevTools

---

## 📞 Support

If you encounter issues:

1. Check the Troubleshooting section above
2. Verify all prerequisites are installed correctly
3. Ensure you're in the correct directory
4. Check browser console for specific error messages

---

## 🎓 Learning Resources

- **React Documentation**: https://react.dev/
- **Redux Toolkit**: https://redux-toolkit.js.org/
- **Vite Guide**: https://vitejs.dev/guide/
- **Vitest**: https://vitest.dev/
- **React Router**: https://reactrouter.com/

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Student ID**: 23521084
