import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="todo-header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">✅</span>
          <h1>Redux ToDo</h1>
        </div>
        <p className="header-subtitle">
          Gestion de tâches avec Redux - Filtrez, ajoutez, modifiez vos tâches
        </p>
      </div>
    </header>
  );
};

export default Header;