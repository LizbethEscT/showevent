import { useState } from "react";
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Formulario from './components/Formulario'
import ContenidoPrincipal from './components/ContenidoPrincipal'
import ListaProductos from './components/ListaProductos' 

import Cart from "./components/Cart";


function App() {
  const [pagina, setPagina] = useState("inicio"); 
  const [activo, setActivo] = useState('activo')

  const [cartItems, setCartItems] = useState([]);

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
      
      <Header setPagina={setPagina} setActivo={setActivo} activo={activo} cartItems={cartItems}/>
      <main>
        {pagina === "inicio" && <ContenidoPrincipal />}
        {pagina === "catalogo" && (
          <ListaProductos onAddToCart={handleAddToCart} />
        )}
        {pagina === "carrito" && (
          <Cart cartItems={cartItems} onRemoveFromCart={handleRemoveToCart} />
        )}
        {pagina === "nosotros" && <h2>Nosotros</h2>}
        {pagina === "contacto" && <Formulario />}
      </main>

      <Footer />
    </>
  )
}

export default App
