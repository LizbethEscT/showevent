import React from 'react';

const CardProducto = ({ producto, onAddToCart }) => {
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
          <span className="product-card-price">
            ${producto.precio.toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart(producto)}
            className="add-to-cart-button"
          >
            Añadir al Carrito
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardProducto;
