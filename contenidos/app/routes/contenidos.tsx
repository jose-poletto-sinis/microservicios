import { useState, useEffect } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Grid, GridColumn, GridToolbar } from "@progress/kendo-react-grid";


export default function Contenidos() {
  const [contenidos, setContenidos] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadContenidos = async () => {
    setLoading(true);
    try {
      // Aquí iría la llamada a la API
      setContenidos([]);
    } catch (error) {
      console.error('Error al cargar contenidos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContenidos();
  }, []);

  return (
  
      <div>
        <h1>Gestión de Contenidos</h1>
        <Grid data={contenidos}>
          <GridToolbar>
            <Button>Nuevo Contenido</Button>
          </GridToolbar>
          <GridColumn field="titulo" title="Título" />
          <GridColumn field="categoria" title="Categoría" />
          <GridColumn field="estado" title="Estado" />
          <GridColumn field="fechaCreacion" title="Fecha Creación" />
        </Grid>
      </div>
    
  );
}
