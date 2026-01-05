import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios"; // Keeping your API import
import "./Register.css"; // Import the scoped CSS

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER",
    serviceType: "",
    about: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h1>Create Account</h1>
          <p>Join Renomate today</p>
        </div>

        {error && <div className="register-error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>I want to join as a:</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="role-select"
            >
              <option value="CUSTOMER">Customer (I need services)</option>
              <option value="VENDOR">Vendor (I provide services)</option>
            </select>
          </div>

          {/* Conditional Fields for Vendor */}
          {form.role === "VENDOR" && (
            <div className="vendor-fields">
              <div className="form-group">
                <label>Service Type</label>
                <input
                  name="serviceType"
                  placeholder="e.g. Plumbing, Electrical, Cleaning"
                  value={form.serviceType}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>About Your Service</label>
                <textarea
                  name="about"
                  placeholder="Tell customers about your experience..."
                  value={form.about}
                  onChange={handleChange}
                  required
                  rows="3"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="register-button"
            disabled={isLoading}
          >
            {isLoading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="register-footer">
          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
