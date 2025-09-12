import React, { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import "./css/formularioCatalogo.css"

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "reservas"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const arr = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setOrders(arr);
      },
      (err) => console.error("Listen error:", err)
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar esta reserva?")) {
      try {
        await deleteDoc(doc(db, "reservas", id));
        alert("Reserva eliminada ✅");
      } catch (err) {
        console.error("Error eliminando reserva:", err);
        alert("Error al eliminar, revisa la consola.");
      }
    }
  };

  return (
    <div>
      <h3>Reservas</h3>
      <ul>
        {orders.map((o) => (
          <li className="order" key={o.id}>
            {o.cliente} — {o.productName} — {o.fecha}{" "}
            {o.createdAt?.toDate ? `(${o.createdAt.toDate().toLocaleString()})` : ""}
            <button onClick={() => handleDelete(o.id)} style={{ marginLeft: "10px" }}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderList;
