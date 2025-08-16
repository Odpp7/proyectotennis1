import { useEffect, useState } from "react";
import { db } from "./firebase/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState("");

  // Obtener datos de Firestore
  const obtenerUsuarios = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Usuario"));
      const docs = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUsuarios(docs);
    } catch (error) {
      console.error("Error al obtener usuarios: ", error);
    }
  };

  // Añadir un nuevo usuario
  const agregarUsuario = async () => {
    if (nuevoUsuario.trim() === "") return;
    try {
      await addDoc(collection(db, "Usuario"), { nombre: nuevoUsuario });
      setNuevoUsuario("");
      obtenerUsuarios(); // refrescar lista
    } catch (error) {
      console.error("Error al agregar usuario:", error);
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Usuarios</h1>

      <input type="text" onChange={(e) => setNuevoUsuario(e.target.value)}/>
      <button onClick={agregarUsuario}>Agregar</button>

      <ul>
        {usuarios.map((usuarios) => (
          <li key={usuarios.id}>{usuarios.nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
