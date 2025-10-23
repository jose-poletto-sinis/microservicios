import { useState, useEffect } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Grid, GridColumn, GridToolbar } from "@progress/kendo-react-grid";


export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadCategorias = async () => {
    setLoading(true);
    try {
      // Aquí iría la llamada a la API
      setCategorias([]);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategorias();
  }, []);

  return (
   
      <div>
        <h1>Gestión de Categorías</h1>
        <Grid data={categorias}>
          <GridToolbar>
            <Button>Nueva Categoría</Button>
          </GridToolbar>
          <GridColumn field="nombre" title="Nombre" />
          <GridColumn field="descripcion" title="Descripción" />
          <GridColumn field="activa" title="Activa" />
        </Grid>
      </div>
 
  );
}
