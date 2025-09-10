import React, { useEffect, useState } from "react";

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [unidades, setUnidades] = useState({});

  useEffect(() => {
    const cargarProducto = async () => {
      try {
        const response = await fetch("/data/catalogo.json"); // ajusta la ruta si es necesario
        if (!response.ok) throw new Error(`ERROR HTTP! Estado: ${response.status}`);

        const data = await response.json();
        setProductos(data);

        // Inicializamos las unidades en 1 por producto
        const unidadesIniciales = {};
        data.forEach((producto) => {
          unidadesIniciales[producto.id] = 1;
        });
        setUnidades(unidadesIniciales);

      } catch (error) {
        console.error("Error cargando productos:", error);
      }
    };

    cargarProducto();
  }, []);

  const aumentarUnidad = (id) => {
    setUnidades((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
  };

  const disminuirUnidad = (id) => {
    setUnidades((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  const comprarProducto = (id) => {
    const cantidad = unidades[id];
    alert(`Has añadido ${cantidad} unidad(es) del producto ${id} al carrito`);
    console.log(`Está comprando ${cantidad} unidad(es) del producto ${id}`);
  };

  return (
    <div className="data-section">
    <div className="productos-container contenedor" id="productos-container">
      {productos.map((producto) => (
        <div className="product-card" key={producto.id}>
          <img
            src={producto.imagen}
            alt={`Imagen del producto: ${producto.nombre}`}
          />
          <h3>{producto.nombre}</h3>
          <p>{producto.descripcion}</p>
          <p>S/ {producto.precio.toFixed(2)}</p>

          <div>
            <div>
              <button
                onClick={() => disminuirUnidad(producto.id)}
              >
                -
              </button>
              <span className="unit-count">{unidades[producto.id]}</span>
              <button
                onClick={() => aumentarUnidad(producto.id)}
            
              >
                +
              </button>
            </div>

            <button
              onClick={() => comprarProducto(producto.id)}
              
            >
              Comprar
            </button>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
};

export default Productos;
