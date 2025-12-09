import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { selectAllProducts } from "../features/inventory/inventorySlice";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/**
 * ANALYTICS PAGE: Heavy Component with Charts
 * Lazy loaded via React.lazy in App.jsx
 * Includes crash simulation button to test Error Boundary
 */
function AnalyticsPage() {
  const products = useSelector(selectAllProducts);
  const [shouldCrash, setShouldCrash] = useState(false);

  // ERROR BOUNDARY TEST: Throw error when button is clicked
  if (shouldCrash) {
    throw new Error("🔥 Simulated crash for Error Boundary testing!");
  }

  // Calculate analytics data
  const categoryData = useMemo(() => {
    const categories = {};

    products.forEach((product) => {
      if (!categories[product.category]) {
        categories[product.category] = {
          name: product.category,
          count: 0,
          totalValue: 0,
        };
      }
      categories[product.category].count++;
      categories[product.category].totalValue +=
        product.price * product.quantity;
    });

    return Object.values(categories);
  }, [products]);

  // Top 10 products by value
  const topProducts = useMemo(() => {
    return [...products]
      .map((p) => ({
        name: p.name.substring(0, 20),
        value: p.price * p.quantity,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [products]);

  // Price distribution
  const priceDistribution = useMemo(() => {
    const ranges = [
      { name: "$0-$50", min: 0, max: 50, count: 0 },
      { name: "$50-$100", min: 50, max: 100, count: 0 },
      { name: "$100-$200", min: 100, max: 200, count: 0 },
      { name: "$200-$500", min: 200, max: 500, count: 0 },
      { name: "$500+", min: 500, max: Infinity, count: 0 },
    ];

    products.forEach((product) => {
      const range = ranges.find(
        (r) => product.price >= r.min && product.price < r.max
      );
      if (range) range.count++;
    });

    return ranges;
  }, [products]);

  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: "700" }}>
          Analytics Dashboard
        </h1>

        {/* ERROR BOUNDARY TEST BUTTON */}
        <button
          onClick={() => setShouldCrash(true)}
          style={{
            padding: "0.625rem 1.25rem",
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "0.5rem",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          🔥 Simulate Crash
        </button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{products.length.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Categories</div>
          <div className="stat-value">{categoryData.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Product Value</div>
          <div className="stat-value">
            $
            {(
              products.reduce((sum, p) => sum + p.price * p.quantity, 0) /
              products.length
            ).toFixed(2)}
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {/* Category Distribution */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Products by Category</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={(entry) => `${entry.name}: ${entry.count}`}
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category Value */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Total Value by Category</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="totalValue" fill="#10b981" name="Total Value" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top 10 Products */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Top 10 Products by Value</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Price Distribution */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Price Distribution</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={priceDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#10b981"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
