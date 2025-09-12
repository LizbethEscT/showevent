import React from "react";
import productos from "../data/producto.js";
import CardProducto from "./CardProducto";


const Menu = ({ onSelect, onAddToCart, pagina }) => {
  return (
    <div className="producto-list-container">
      <h2 className="products-heading">Catálogo</h2>
      <div className="products-grid contenedor">
        {productos.map((producto) => (
          <CardProducto
            key={producto.id}
            producto={producto}
            onSelect={onSelect}
            onAddToCart={onAddToCart}
            pagina={pagina} 
          />
        ))}
      </div>
    </div>
  );
};

export default Menu;
