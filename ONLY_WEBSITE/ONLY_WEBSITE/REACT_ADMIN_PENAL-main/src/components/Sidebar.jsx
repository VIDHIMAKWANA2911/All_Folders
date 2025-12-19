import React from 'react';
import './Sidebar.css';

export default function Sidebar({ isHovered, setIsHovered }) {
  return (
    <div 
      className={`sidebar ${isHovered ? 'expanded' : 'collapsed'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="logo">
        <h2>SalesPanel</h2>
      </div>

      <ul className="menu">
        <li className="active">
          <a href="#"><i className="fas fa-home"></i><span>Dashboard</span></a>
        </li>
        <li>
          <a href="#"><i className="fas fa-user-friends"></i><span>Customer Profile</span></a>
        </li>
        <li>
          <a href="#"><i className="fas fa-chart-pie"></i><span>Analytics</span></a>
        </li>
        <li>
          <a href="#"><i className="fas fa-box"></i><span>Orders</span></a>
        </li>
        <li>
          <a href="#"><i className="fas fa-life-ring"></i><span>Help Center</span></a>
        </li>
        <li>
          <a href="#"><i className="fas fa-star-half-alt"></i><span>Reviews</span></a>
        </li>
        <li>
          <a href="#"><i className="fas fa-cogs"></i><span>Settings</span></a>
        </li>
        <li className="logout">
          <a href="#"><i className="fas fa-sign-out-alt"></i><span>Logout</span></a>
        </li>
      </ul>
    </div>
  );
}
