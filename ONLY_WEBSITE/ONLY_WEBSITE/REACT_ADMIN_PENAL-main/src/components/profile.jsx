import React from "react";
import { useNavigate } from "react-router-dom"; 
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const admin = {
    name: "Vidhi Makwana",
    email: "vidhi.admin@example.com",
    phone: "+91 9876543210",
    address: "Surat, Gujarat, India",
    role: "Administrator",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  };

  const handleLogout = () => {
    // session/localStorage clear karo
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
  };

  return (
    <div className="profile-page">
      <h2 className="profile-title">Admin Profile</h2>

      <div className="profile-card">
        <div className="profile-avatar">
          <img src={admin.image} alt={admin.name} />
        </div>

        <div className="profile-info">
          <h3 className="admin-name">{admin.name}</h3>
          <p className="admin-role">{admin.role}</p>

          <div className="profile-details">
            <p><i className="fas fa-envelope"></i> {admin.email}</p>
            <p><i className="fas fa-phone"></i> {admin.phone}</p>
            <p><i className="fas fa-map-marker-alt"></i> {admin.address}</p>
          </div>

          <div className="profile-actions">
            <button className="btn edit-btn">
              <i className="fas fa-user-edit"></i> Edit
            </button>
            <button className="btn logout-btn" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}
