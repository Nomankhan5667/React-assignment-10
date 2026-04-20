import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">📋 Task Board</h1>
        <p className="header-subtitle">Manage your tasks efficiently</p>
      </div>
    </header>
  );
};

export default Header;
