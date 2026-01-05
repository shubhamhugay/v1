import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./VendorProfile.css"; // Import scoped CSS

export default function VendorProfile() {
  const { vendorId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const res = await api.get(`/vendors/${vendorId}`);
        setVendor(res.data);
      } catch (error) {
        console.error("Failed to fetch vendor profile", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [vendorId]);

  const handleChat = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    navigate(`/customer?chatWith=${vendorId}`);
  };

  if (loading) {
    return (
      <div className="vendor-profile-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="vendor-profile-container">
        <div className="error-state">
          <h2>Vendor Not Found</h2>
          <Link to="/vendors" className="back-link">
            Return to List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="vendor-profile-container">
      {/* Navigation Breadcrumb */}
      <div className="nav-header">
        <Link to="/vendors" className="back-btn">
          &larr; Back to Vendors
        </Link>
      </div>

      {/* Hero Profile Section */}
      <div className="profile-hero">
        <div className="profile-avatar">{vendor.name.charAt(0)}</div>

        <div className="profile-info">
          <span className="service-tag">{vendor.serviceType}</span>
          <h1>{vendor.name}</h1>
          <p className="about-text">{vendor.about || "No bio available."}</p>

          {user?.role === "CUSTOMER" && (
            <button onClick={handleChat} className="chat-cta-button">
              Start Chat & Request Job
            </button>
          )}
        </div>
      </div>

      {/* Work History / Portfolio */}
      <div className="portfolio-section">
        <h3>Work History & Portfolio</h3>
        <div className="separator"></div>

        {vendor.workHistory.length === 0 ? (
          <p className="no-history">No work history uploaded yet.</p>
        ) : (
          <div className="portfolio-grid">
            {vendor.workHistory.map((work, index) => (
              <div key={index} className="portfolio-card">
                <div className="image-wrapper">
                  <img
                    src={
                      work.imageUrl ||
                      "https://via.placeholder.com/400x300?text=No+Image"
                    }
                    alt={work.title}
                  />
                  <div className="overlay"></div>
                </div>
                <div className="portfolio-content">
                  <h4>{work.title}</h4>
                  <p>{work.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
