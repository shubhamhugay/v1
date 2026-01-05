import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css"; // Import scoped CSS

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-content">
        {/* Logo Section */}
        <Link to="/" className="navbar-logo">
          Renomate<span className="dot">.</span>
        </Link>

        {/* Links Section */}
        <div className="navbar-links">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="navbar-btn navbar-btn-primary">
                Register
              </Link>
            </>
          ) : (
            <>
              {/* Role Based Dashboard Link */}
              {user?.role === "CUSTOMER" && (
                <Link to="/customer" className="navbar-link">
                  Dashboard
                </Link>
              )}

              {user?.role === "VENDOR" && (
                <Link to="/vendor" className="navbar-link">
                  Vendor Hub
                </Link>
              )}

              {/* User Identity & Logout */}
              <span className="navbar-user">
                Hello, {user?.name?.split(" ")[0]}
              </span>

              <button
                onClick={handleLogout}
                className="navbar-btn navbar-btn-danger"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
