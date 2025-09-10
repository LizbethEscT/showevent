import { useState } from "react";
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Formulario from './components/Formulario'
import ContenidoPrincipal from './components/ContenidoPrincipal'
import Productos from './components/ListaProductos' 
function App() {
  const [pagina, setPagina] = useState("inicio"); 
  const [activo, setActivo] = useState('activo')

  return (
    <>
      
      <Header setPagina={setPagina} setActivo={setActivo} activo={activo}/>

      <main>
        {pagina === "inicio" && <ContenidoPrincipal />}
        {pagina === "catalogo" && <Productos />}
        {pagina === "nosotros" && <h2>Sobre nosotros</h2>}
        {pagina === "contacto" && <Formulario />}
      </main>

      <Footer />
    </>
  )
}

export default App
