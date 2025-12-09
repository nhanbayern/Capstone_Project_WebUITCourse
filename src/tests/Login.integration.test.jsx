import { configureStore } from "@reduxjs/toolkit";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect, beforeEach } from "vitest";
import App from "../App";
import authReducer from "../features/auth/authSlice";
import inventoryReducer from "../features/inventory/inventorySlice";
import uiReducer from "../features/ui/uiSlice";

/**
 * INTEGRATION TEST: Login Flow
 * Tests the complete user journey from login to dashboard
 * Verifies:
 * - Login form validation
 * - Redux state updates
 * - Navigation after successful login
 * - Protected route access
 */

function renderWithProviders(
  ui,
  {
    preloadedState = {},
    store = configureStore({
      reducer: {
        auth: authReducer,
        inventory: inventoryReducer,
        ui: uiReducer,
      },
      preloadedState,
    }),
    ...renderOptions
  } = {}
) {
  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <BrowserRouter>{children}</BrowserRouter>
      </Provider>
    );
  }

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}

describe("Login Integration Test", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should allow admin user to login and navigate to inventory", async () => {
    // Render the App
    renderWithProviders(<App />);

    // Initially should show login page
    expect(screen.getByText(/Welcome to NexSales/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();

    // Fill in admin credentials
    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const loginButton = screen.getByRole("button", { name: /Sign In/i });

    fireEvent.change(emailInput, { target: { value: "admin@nexsales.com" } });
    fireEvent.change(passwordInput, { target: { value: "admin123" } });

    // Click login button
    fireEvent.click(loginButton);

    // Wait for login process (1 second delay in mock API)
    await waitFor(
      () => {
        // Should redirect to inventory page
        expect(screen.getByText(/Inventory Management/i)).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    // Should show user info in sidebar
    expect(screen.getByText(/admin/i)).toBeInTheDocument();
    expect(screen.getByText(/Logout/i)).toBeInTheDocument();
  });

  it("should show validation error for invalid email", async () => {
    renderWithProviders(<App />);

    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const loginButton = screen.getByRole("button", { name: /Sign In/i });

    // Enter invalid email
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.click(loginButton);

    // Should show validation error
    await waitFor(() => {
      expect(
        screen.getByText(/Please enter a valid email address/i)
      ).toBeInTheDocument();
    });
  });

  it("should show error for incorrect credentials", async () => {
    renderWithProviders(<App />);

    const emailInput = screen.getByLabelText(/Email Address/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const loginButton = screen.getByRole("button", { name: /Sign In/i });

    // Enter wrong credentials
    fireEvent.change(emailInput, { target: { value: "wrong@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "wrongpassword" } });
    fireEvent.click(loginButton);

    // Should show error message
    await waitFor(
      () => {
        expect(screen.getByText(/Invalid credentials/i)).toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });

  it("should allow logout and return to login page", async () => {
    // Start with authenticated state
    const { store } = renderWithProviders(<App />, {
      preloadedState: {
        auth: {
          isAuthenticated: true,
          user: { email: "admin@nexsales.com", name: "Admin User" },
          role: "admin",
          loading: false,
        },
      },
    });

    // Should be on inventory page
    expect(screen.getByText(/Inventory Management/i)).toBeInTheDocument();

    // Click logout button
    const logoutButton = screen.getByRole("button", { name: /Logout/i });
    fireEvent.click(logoutButton);

    // Should return to login page
    await waitFor(() => {
      expect(screen.getByText(/Welcome to NexSales/i)).toBeInTheDocument();
    });

    // Redux store should be cleared
    expect(store.getState().auth.isAuthenticated).toBe(false);
    expect(store.getState().auth.user).toBeNull();
  });
});
