// src/components/Formulario.jsx
import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import "./css/formularioCatalogo.css"

 const FormularioCtalogo = ({ selectedProduct }) => {
  const [cliente, setCliente] = useState("");
  const [fecha, setFecha] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct) return alert("Selecciona un producto primero.");

    try {
      await addDoc(collection(db, "reservas"), {
        cliente,
        fecha,
        productId: selectedProduct.id,
        productName: selectedProduct.nombre,
        price: selectedProduct.precio,
        createdAt: serverTimestamp()
      });
      setCliente("");
      setFecha("");
      alert("Reserva enviada ✅");
    } catch (err) {
      console.error("Error guardando reserva:", err);
      alert("Error al enviar, revisa la consola.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form_grid">
      <p>Producto: {selectedProduct ? selectedProduct.nombre : "Ninguno"}</p>
      <input className="input" value={cliente} onChange={e => setCliente(e.target.value)} placeholder="Tu nombre" required />
      <input className="input" type="date" value={fecha} onChange={e => setFecha(e.target.value)} required />
      <button className="input" type="submit">Reservar</button>
    </form>
  );
}

export default FormularioCtalogo;