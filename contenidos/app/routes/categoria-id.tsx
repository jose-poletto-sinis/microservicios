import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Button } from "@progress/kendo-react-buttons";

export default function CategoriaId() {
  const { id } = useParams();
  const [categoria, setCategoria] = useState(null);

  useEffect(() => {
    if (id) {
      // Aquí iría la llamada a la API para obtener la categoría específica
      console.log('Cargando categoría:', id);
    }
  }, [id]);

  return (
    <div>
      <h1>Categoría {id}</h1>
      <p>Detalles de la categoría</p>
      <Button>Editar</Button>
    </div>
  );
}

