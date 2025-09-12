import React from 'react';
import catalogos from '../data/catalogo.json';
import CardProducto from './CardProducto';
import "../components/css/card.css"

const ListaProductos = ({ onAddToCart, pagina}) => {
  return (
    <div className="producto-list-container">
      <h2 className="products-heading">Nuestros Productos</h2>
      <div className="products-grid contenedor">
        {catalogos.map((producto) => (
          <CardProducto
            key={producto.id}
            producto={producto}   
            onAddToCart={onAddToCart}
             pagina={pagina}
          />

        ))}
      </div>
    </div>
  );
};


export default ListaProductos;