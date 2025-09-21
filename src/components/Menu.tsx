import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Menu: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Главная' },
    { path: '/drift', label: 'Дрифт-такси' },
    { path: '/timeattack', label: 'Time Attack' },
    { path: '/forza', label: 'Forza Karting' }
  ];

  return (
    <nav className="menu">
      {menuItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`menu__item ${
            location.pathname === item.path ? 'menu__item-active' : ''
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default Menu;
