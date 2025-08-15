import React from "react";

const NavBar = () => {
  return (
    <div className="navbar-wrapper">
      <div className="navbar-logo-background">
        <img className="navbar-logo" src="/pathways_logo.png" alt="logo" />
      </div>
      <nav className="navbar">
        <a href="#hero-wrapper">Início</a>
        <a href="#services-wrapper">Serviços</a>
        <a href="#about-wrapper">Sobre Nós</a>
        <a id="contact-info">WhatsApp: 978-648-8772</a>
      </nav>
    </div>
  );
};

export default NavBar;
