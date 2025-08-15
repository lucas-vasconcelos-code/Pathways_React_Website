import React from "react";

const NavBar = () => {
  return (
    <div className="navbar-wrapper">
      <div className="navbar-logo-background">
        <img className="navbar-logo" src="/pathways_logo.png" alt="logo" />
      </div>
      <nav className="navbar">
        <a href="#hero-wrapper">Início</a>
        <a href="#services-wrapper">Services</a>
        <a href="#about-wrapper">About</a>
        <a href="#contact-wrapper">Contact</a>
      </nav>
    </div>
  );
};

export default NavBar;
