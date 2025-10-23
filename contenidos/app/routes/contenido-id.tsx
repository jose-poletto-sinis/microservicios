import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Button } from "@progress/kendo-react-buttons";

export default function ContenidoId() {
  const { id } = useParams();
  const [contenido, setContenido] = useState(null);

  useEffect(() => {
    if (id) {
      // Aquí iría la llamada a la API para obtener el contenido específico
      console.log('Cargando contenido:', id);
    }
  }, [id]);

  return (
    <div>
      <h1>Contenido {id}</h1>
      <p>Detalles del contenido</p>
      <Button>Editar</Button>
    </div>
  );
}

