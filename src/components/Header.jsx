import React from "react";

const Header = ({ setPagina, setActivo, activo, cartItems }) => {
  return (
    <header className="navegador">
      <div className="navegador_principal contenedor">
        <div className="logo">
          <span className="logo__enlace cursor-pointer" onClick={() => { setPagina("inicio"); setActivo('inicio'); }}>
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
          <a onClick={() => { setPagina("inicio"); setActivo('inicio'); }} className={activo === 'inicio' ? 'activo' : ''}>Inicio</a>
          <a onClick={() => { setPagina("catalogo"); setActivo('catalogo') }} className={activo === 'catalogo' ? 'activo' : ''}>Catálogo</a>
          <a onClick={() => { setPagina("nosotros"); setActivo('nosotros') }} className={activo === 'nosotros' ? 'activo' : ''}>Sobre nosotros</a>
          <a onClick={() => { setPagina("contacto"); setActivo('contacto') }} className={activo === 'contacto' ? 'activo' : ''}>Contacto</a>
          <a onClick={function () { setPagina('reserva'); setActivo('reserva') }} className={activo === 'reserva' ? 'activo' : ''}>Reserva</a>
          <a
            onClick={() => { setPagina("carrito"); setActivo("carrito"); }}
            className={`${activo === "carrito" ? "activo" : ""} ${cartItems.length > 0 ? "con-items" : ""}`}
          >
            <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-shopping-cart-up"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M12.5 17h-6.5v-14h-2" /><path d="M6 5l14 1l-.854 5.977m-2.646 1.023h-10.5" /><path d="M19 22v-6" /><path d="M22 19l-3 -3l-3 3" /></svg>
            {cartItems.length > 0 && (
              <span className="cart-badge">
                {cartItems.length}
              </span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
