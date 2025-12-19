import React, { useState } from 'react';
import "./Main.css";
import { useNavigate } from "react-router-dom";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';

const lineData = [
  { name: 'Jan', uv: 400 },
  { name: 'Feb', uv: 300 },
  { name: 'Mar', uv: 500 },
  { name: 'Apr', uv: 200 },
  { name: 'May', uv: 400 },
  { name: 'June', uv: 900 },
  { name: 'July', uv: 400 },
  { name: 'August', uv: 100 },
];

export default function Main({ isSidebarHovered }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    // navigate("/");
  };

  const sidebarWidth = isSidebarHovered ? 260 : 100; 

  return (
    <div 
      className="main-content"
      style={{ marginLeft: `${sidebarWidth}px`, transition: 'margin-left 0.9s' }}
    >
      {/* Header */}
      <div className="header-wrapper">
        <div className="header-title">
          <span className='sub-title'>Customer Analytics</span>
          <h2 className='main-title'>Sales Dashboard</h2>
        </div>

        <div className="user-info">
          <div className="search-box">
            <i className="fa-solid fa-search search-icon"></i>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="table-search-input"
            />
          </div>

          <div
            className="profile-container"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <img
              src="https://randomuser.me/api/portraits/women/65.jpg"
              alt="User"
              className="profile-pic"
            />
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <ul>
                  <li onClick={() => navigate("/profile")}>My Profile</li>
                  <li>Settings</li>
                  <li onClick={handleLogout}>Logout</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="card-container">
        <h3 className='main-title'>CUSTOMER DATA</h3>
        <div className="card-wrapper">
          <div className="payment-card light-red">
            <div className="card-header">
              <div className="amount">
                <span className='title'>Total Revenue</span>
                <span className="amount-value"> $900.00</span>
              </div>
              <i className='fas fa-wallet icon'></i>
            </div>
            <span className="card-detalis">Card ****3856</span>
            <div className="card-extra">
              <span>Revenue Goal</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "75%", backgroundColor: "#ff6b6b" }}></div>
              </div>
            </div>
          </div>

          <div className="payment-card light-purple">
            <div className="card-header">
              <div className="amount">
                <span className='title'>Orders Today</span>
                <span className="amount-value"> 90 Items</span>
              </div>
              <i className='fas fa-box-open icon dark-purple'></i>
            </div>
            <span className="card-detalis">Order ID ****93543</span>
            <div className="card-extra">
              <span>Order Completion</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "60%", backgroundColor: "#a67cff" }}></div>
              </div>
            </div>
          </div>

          <div className="payment-card light-green">
            <div className="card-header">
              <div className="amount">
                <span className='title'>Paid Customers</span>
                <span className="amount-value"> 250 Users</span>
              </div>
              <i className='fas fa-user-check icon dark-green'></i>
            </div>
            <span className="card-detalis">****9067</span>
            <div className="card-extra">
              <span>Payment Status</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "90%", backgroundColor: "#55cc55" }}></div>
              </div>
            </div>
          </div>

          <div className="payment-card light-blue">
            <div className="card-header">
              <div className="amount">
                <span className='title'>Processed Payments</span>
                <span className="amount-value"> $190.00</span>
              </div>
              <i className='fas fa-check-circle icon dark-blue'></i>
            </div>
            <span className="card-detalis">****3456</span>
            <div className="card-extra">
              <span>Processing Rate</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "50%", backgroundColor: "#6bc1ff" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Line Graph */}
      <div className="card-graph">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="uv" stroke="#d4a762" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Extra Section Below Graph */}
      <div className="extra-section">
        {/* Left - Pie Chart */}
        <div className="pie-chart-card">
          <h3 className="main-title">Income vs Expenses</h3>
          <ResponsiveContainer width="100%" height={380}>
            <PieChart>
              <Pie
                data={[
                  { name: "Income", value: 4200 },
                  { name: "Expenses", value: 1010 },
                ]}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={180}
                label
              >
                <Cell fill="#55cc55" />
                <Cell fill="#ff6b6b" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Right - Recent Activities */}
        <div className="recent-activities-card">
          <h3 className="main-title">Recent Activities</h3>
          <ul className="activities-list">
            <li>✅ Payment of $500 received from Client A</li>
            <li>📦 Order #2345 shipped to Surat</li>
            <li>⚠️ Pending Invoice for Client B</li>
            <li>👤 New customer registered: Neha</li>
          </ul>
        </div>
      </div>

      {/* KPI Cards Section */}
      <div className="kpi-cards-section">
        <h3 className="main-title">Key Performance Indicators</h3>
        <div className="kpi-cards-wrapper">
          <div className="kpi-card light-orange">
            <div className="kpi-header">
              <span className="kpi-title">New Customers</span>
              <span className="kpi-value">150</span>
            </div>
            <div className="kpi-footer">Compared to last month +12%</div>
          </div>

          <div className="kpi-card light-purple">
            <div className="kpi-header">
              <span className="kpi-title">Orders Processed</span>
              <span className="kpi-value">320</span>
            </div>
            <div className="kpi-footer">Compared to last week +8%</div>
          </div>

          <div className="kpi-card light-green">
            <div className="kpi-header">
              <span className="kpi-title">Revenue Today</span>
              <span className="kpi-value">$4,200</span>
            </div>
            <div className="kpi-footer">Compared to yesterday +15%</div>
          </div>

          <div className="kpi-card light-blue">
            <div className="kpi-header">
              <span className="kpi-title">Pending Payments</span>
              <span className="kpi-value">$1,100</span>
            </div>
            <div className="kpi-footer">Compared to last week -5%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
