import { useState } from "react";
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Formulario from './components/Formulario'
import ContenidoPrincipal from './components/ContenidoPrincipal'
import ListaProductos from './components/ListaProductos' 

import Cart from "./components/Cart";
import Menu from "./components/Menu";
import OrderList from "./components/OrdersList";
import FormularioCatalogo from "./components/FormularioCatalogo";



function App() {
  const [pagina, setPagina] = useState("inicio"); 
  const [activo, setActivo] = useState('activo')

  const [cartItems, setCartItems] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product]);
  };

  const handleRemoveToCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  return (
    <>
      
      <Header
        setPagina={setPagina}
        setActivo={setActivo}
        activo={activo}
        cartItems={cartItems}
        pagina={pagina} // 🔹 Pasamos página actual al Header
      />
      <main>
        {pagina === "inicio" && <ContenidoPrincipal />}
        {pagina === "contacto" && <Formulario />}
        {pagina === "catalogo" && (
          <ListaProductos onAddToCart={handleAddToCart} pagina={pagina}/>
        )}
        {pagina === "carrito" && (
          <Cart cartItems={cartItems} onRemoveFromCart={handleRemoveToCart} />
        )}
        {pagina === "nosotros" && <h2>Nosotros</h2>}
        {pagina === "reserva" && (
          <div>
            <h1>Sistema de Reservas</h1>
            <Menu
              onSelect={setProductoSeleccionado}
              onAddToCart={handleAddToCart}
              pagina={pagina}   // 🔹 pasar página actual
            />
            <FormularioCatalogo selectedProduct={productoSeleccionado} />
            <OrderList />
          </div>
        )}
      </main>

      <Footer />
    </>
  )
}

export default App
