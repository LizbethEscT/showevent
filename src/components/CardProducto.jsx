import React from 'react';
import "./css/card.css"

const CardProducto = ({ producto, onAddToCart, pagina,  onSelect }) => {
  return (
    <div className="product-card">
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className="product-card-image"
      />
      <div className="product-card-content">
        <h3 className="product-card-name">{producto.nombre}</h3>
        <p className="product-card-description">{producto.descripcion}</p>
        <div className="product-card-actions">
          <span className="product-card-price precio">
            ${producto.precio.toFixed(2)}
          </span>
          {/* Solo mostramos el botón "Seleccionar" si NO estamos en catálogo */}
          {pagina !== "catalogo" && (
            <button className='botones precio' onClick={() => onSelect(producto)}>Seleccionar</button>
          )}

          {/* Solo mostramos el botón "Añadir al Carrito" si NO estamos en reserva */}
          {pagina !== "reserva" && (
            <button
              onClick={() => onAddToCart(producto)}
              className="add-to-cart-button precio botones"
            >
              Añadir al Carrito
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardProducto;
