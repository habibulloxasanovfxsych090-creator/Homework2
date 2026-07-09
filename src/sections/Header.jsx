import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="site-header">
      <div className="logo">
        <a href="https://imgbb.com/">
        <img className='logom' src="https://i.ibb.co/WpNY3yTG/2362948918c64aa97762b2a3a082962b9f5603a2.png" alt="2362948918c64aa97762b2a3a082962b9f5603a2" border="0" />
        </a>
      </div>
      <nav className="navigation">
        <a href="#home" className="active">Главная</a>
        <a href="#tours">Экскурсии</a>
        <a href="#about">Личный кабинет</a>
      </nav>
    </header>
  );
}

export default Header;


