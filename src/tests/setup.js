import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";
import { beforeAll, afterEach, afterAll } from "vitest";

/**
 * MSW (Mock Service Worker) Setup
 * Intercepts HTTP requests during tests
 * Provides mock responses for API calls
 */

// Mock API handlers
export const handlers = [
  // Mock login endpoint
  http.post("/api/auth/login", async ({ request }) => {
    const body = await request.json();

    // Simulate authentication
    if (body.email === "admin@nexsales.com" && body.password === "admin123") {
      return HttpResponse.json({
        user: { email: body.email, name: "Admin User" },
        role: "admin",
        token: "mock-admin-token",
      });
    }

    if (body.email === "user@nexsales.com" && body.password === "user123") {
      return HttpResponse.json({
        user: { email: body.email, name: "Regular User" },
        role: "user",
        token: "mock-user-token",
      });
    }

    return HttpResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }),

  // Mock inventory endpoint
  http.get("/api/inventory", () => {
    // Return sample inventory data
    const sampleProducts = Array.from({ length: 100 }, (_, i) => ({
      id: `product-${i + 1}`,
      name: `Product ${i + 1}`,
      sku: `SKU${String(i + 1).padStart(5, "0")}`,
      price: Math.random() * 500 + 10,
      quantity: Math.floor(Math.random() * 100),
      category: ["Electronics", "Clothing", "Food", "Books", "Toys"][i % 5],
    }));

    return HttpResponse.json({ products: sampleProducts });
  }),
];

// Setup MSW server
export const server = setupServer(...handlers);

// Start server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));

// Reset handlers after each test
afterEach(() => server.resetHandlers());

// Clean up after all tests
afterAll(() => server.close());
