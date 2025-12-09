import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { toast } from "react-toastify";

// Mock login API
const mockLogin = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "admin@nexsales.com" && password === "admin123") {
        resolve({
          token: "mock-jwt-token-admin",
          role: "admin",
          user: { email, name: "Admin User" },
        });
      } else if (email === "user@nexsales.com" && password === "user123") {
        resolve({
          token: "mock-jwt-token-user",
          role: "user",
          user: { email, name: "Regular User" },
        });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1000);
  });
};

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await mockLogin(formData.email, formData.password);
      dispatch(loginSuccess(response));
      toast.success(`Welcome back, ${response.user.name}!`);

      // Redirect based on role
      if (response.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/products");
      }
    } catch (error) {
      toast.error(error.message);
      setErrors({ password: "Invalid email or password" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">NexSales</h1>
          <p className="login-subtitle">Enterprise Admin Dashboard</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@nexsales.com"
              disabled={loading}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              disabled={loading}
            />
            {errors.password && (
              <div className="form-error">{errors.password}</div>
            )}
          </div>

          <button type="submit" disabled={loading} style={{ width: "100%" }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
          }}
        >
          <p
            style={{
              fontSize: "0.875rem",
              color: "#6b7280",
              marginBottom: "0.5rem",
            }}
          >
            <strong>Demo Credentials:</strong>
          </p>
          <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>
            Admin: admin@nexsales.com / admin123
            <br />
            User: user@nexsales.com / user123
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
