import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Button } from "@progress/kendo-react-buttons";

export default function PlantillaId() {
  const { id } = useParams();
  const [plantilla, setPlantilla] = useState(null);

  useEffect(() => {
    if (id) {
      // Aquí iría la llamada a la API para obtener la plantilla específica
      console.log('Cargando plantilla:', id);
    }
  }, [id]);

  return (
    <div>
      <h1>Plantilla {id}</h1>
      <p>Detalles de la plantilla</p>
      <Button>Editar</Button>
    </div>
  );
}

