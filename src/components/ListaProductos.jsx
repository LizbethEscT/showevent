import React from 'react';
import productos from '../data/catalogo.json';
import CardProducto from './CardProducto';
import "../components/css/card.css"

const ListaProductos = ({ onAddToCart }) => {
  return (
    <div className="producto-list-container">
      <h2 className="products-heading">Nuestros Productos</h2>
      <div className="products-grid contenedor">
        {productos.map((producto) => (
          <CardProducto
            key={producto.id}
            producto={producto}   
            onAddToCart={onAddToCart}
          />

        ))}
      </div>
    </div>
  );
};


export default ListaProductos;