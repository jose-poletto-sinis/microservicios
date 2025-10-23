import { useState, useEffect } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Grid, GridColumn, GridToolbar } from "@progress/kendo-react-grid";
import { SpanishGridProvider } from "~/components/spanish-grid-provider";

export default function Plantillas() {
  const [plantillas, setPlantillas] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadPlantillas = async () => {
    setLoading(true);
    try {
      // Aquí iría la llamada a la API
      setPlantillas([]);
    } catch (error) {
      console.error('Error al cargar plantillas:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlantillas();
  }, []);

  return (
    <SpanishGridProvider>
      <div>
        <h1>Gestión de Plantillas</h1>
        <Grid data={plantillas}>
          <GridToolbar>
            <Button>Nueva Plantilla</Button>
          </GridToolbar>
          <GridColumn field="nombre" title="Nombre" />
          <GridColumn field="tipo" title="Tipo" />
          <GridColumn field="activa" title="Activa" />
        </Grid>
      </div>
    </SpanishGridProvider>
  );
}
