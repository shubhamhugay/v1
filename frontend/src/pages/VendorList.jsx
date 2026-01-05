import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import "./VendorList.css"; // Import scoped CSS

export default function VendorList() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await api.get("/vendors");
        setVendors(res.data);
      } catch (error) {
        console.error("Failed to fetch vendors", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  if (loading) {
    return (
      <div className="vendor-list-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Finding professionals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="vendor-list-container">
      <div className="vendor-header">
        <h2>Available Service Providers</h2>
        <p>Browse top-rated professionals for your renovation needs</p>
      </div>

      {vendors.length === 0 ? (
        <div className="empty-state">
          <p>No vendors found at the moment.</p>
        </div>
      ) : (
        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <div key={vendor._id || vendor.id} className="vendor-card">
              <div className="card-top">
                <div className="vendor-avatar">{vendor.name.charAt(0)}</div>
                <div className="vendor-badge">
                  {vendor.serviceType || "General Service"}
                </div>
              </div>

              <h3>{vendor.name}</h3>

              <p className="vendor-about">
                {vendor.about
                  ? vendor.about.substring(0, 80) + "..."
                  : "No description provided."}
              </p>

              <div className="card-footer">
                <Link
                  to={`/vendors/${vendor._id || vendor.id}`}
                  className="profile-btn"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
