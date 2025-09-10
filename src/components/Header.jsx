import React from "react";

const Header = ({ setPagina, setActivo , activo }) => {
  return (
    <header className="navegador">
      <div className="navegador_principal contenedor">
        <div className="logo">
          <span className="logo__enlace cursor-pointer" onClick={() => {setPagina("inicio"); setActivo('inicio');}}>
            <span className="letra show">S</span>
            <span className="show">h</span>
            <span className="show">o</span>
            <span className="show">w</span>
            <span className="letar__event show">E</span>
            <span className="show">v</span>
            <span className="show">e</span>
            <span className="show">n</span>
            <span className="show">t</span>
          </span>
        </div>
        <nav className="navegador_enlaces flex">
          <a onClick={() => {setPagina("inicio"); setActivo('inicio');}} className={activo === 'inicio' ? 'activo': '' }>Inicio</a>
          <a onClick={() => {setPagina("catalogo"); setActivo('catalogo')}} className={activo === 'catalogo' ? 'activo': '' }>Catálogo</a>
          <a onClick={() => {setPagina("nosotros"); setActivo('nosotros')}} className={activo === 'nosotros' ? 'activo': '' }>Sobre nosotros</a>
          <a onClick={() => {setPagina("contacto"); setActivo('contacto')}} className={activo === 'contacto' ? 'activo': ''}>Contacto</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
