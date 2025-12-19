import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Main from './components/Main';
import Profile from './components/profile';
import './App.css';

function App() {
  const [isSidebarHovered, setIsSidebarHovered] = useState(false); // Sidebar hover state

  return (
    <div className="app-wrapper">
      <Routes>
        
        {/* Dashboard Routes */}
        <Route path="/" element={
          <div className="dashboard-layout">
            <Sidebar 
              isHovered={isSidebarHovered} 
              setIsHovered={setIsSidebarHovered} 
            />
            <Main isSidebarHovered={isSidebarHovered} />
          </div>
        } />

        {/* Profile Route */}
        <Route path="/profile" element={
          <div className="dashboard-layout">
            <Sidebar 
              isHovered={isSidebarHovered} 
              setIsHovered={setIsSidebarHovered} 
            />
            <Profile />
          </div>
        } />
      </Routes>
    </div>
  );
}

export default App;
