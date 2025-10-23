import { useState, useEffect } from 'react';
//TELERIK
import { Button } from '@progress/kendo-react-buttons';
import {
    Grid,
    GridColumn,
    GridToolbar,
    GridColumnMenuFilter,
} from '@progress/kendo-react-grid';
import { filterIcon } from '@progress/kendo-svg-icons';
//REACT ROUTER
import { Outlet, useNavigate, useLocation } from 'react-router';
//API
import { getTiposContenido } from '~/api/tipos-contenido1';
//COMPONENTS
import { SpanishGridProvider } from '~/components/spanish-grid-provider';

interface TipoContenido {
    idTipoContenido: number;
    nombre: string;
    comentario: string;
    activo: boolean;
}

const CustomCellAction = (props: any) => {
    const navigate = useNavigate();
    return (
        <td {...props.tdProps}>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
                <Button
                    onClick={() => {
                        const dataItem = props.dataItem;
                        // Crear URL con todos los parámetros del tipo de contenido
                        const params = new URLSearchParams({
                            idTipoContenido: dataItem.idTipoContenido.toString(),
                            nombre: dataItem.nombre || '',
                            comentario: dataItem.comentario || '',
                            activo: dataItem.activo ? 'true' : 'false'
                        });
                        navigate(`editar/${dataItem.idTipoContenido}?${params.toString()}`);
                    }}>
                    Editar
                </Button>
                <Button
                    onClick={() => {
                        const dataItem = props.dataItem;
                        navigate(`eliminar/${dataItem.idTipoContenido}?nombre=${encodeURIComponent(dataItem.nombre)}`);
                    }}>
                    Eliminar
                </Button>
            </div>
        </td>
    );
};

const CustomActivoCell = (props: any) => {
    return (
        <td>
            {props.dataItem.activo ? 'Si' : 'No'}
        </td>
    );
};

export default function CMSTiposContenidos() {
    const navigate = useNavigate();
    const location = useLocation();
    const [data, setData] = useState<TipoContenido[]>([]);

    const loadData = () => {
        getTiposContenido()
            .then((response: any) => {
                if (Array.isArray(response)) {
                    setData(response);
                } else {
                    setData([]);
                }
            })
            .catch(() => setData([]));
    };

    // Cargar datos inicialmente
    useEffect(() => {
        loadData();
    }, []);

    // Recargar datos cuando cambia la ruta
    useEffect(() => {
        if (location.pathname === '/CMSTiposContenidos') {
            loadData();
        }
    }, [location.pathname]);


    const handleNuevoTipoContenido = () => {
        // Crear URL con datos iniciales para nuevo tipo de contenido
        const params = new URLSearchParams({
            idTipoContenido: '0',
            nombre: '',
            comentario: '',
            activo: 'true'
        });
        navigate(`crear?${params.toString()}`);
    };


    return (
        <>
            <SpanishGridProvider>
                <Grid
                    style={{ height: "500px" }}
                    data={data}
                    dataItemKey="idTipoContenido"
                    sortable={true}
                    columnMenu={GridColumnMenuFilter}
                    navigatable={true}
                    columnMenuIcon={filterIcon}
                >
                    <GridToolbar>
                        <Button themeColor={"primary"} onClick={handleNuevoTipoContenido}>
                            Agregar Tipo de Contenido
                        </Button>
                    </GridToolbar>
                    <GridColumn field="idTipoContenido" title="ID Tipo Contenido" width={150} filter="numeric" />
                    <GridColumn field="nombre" title="Nombre" width={250} />
                    <GridColumn field="comentario" title="Comentario" width={300} />
                    <GridColumn
                        field="activo"
                        width={100}
                        title="Activo"
                        filter="boolean"
                        cells={{ data: CustomActivoCell }}
                    />
                <GridColumn cells={{ data: CustomCellAction }} title="Acciones" width="200px" filterable={false} />
            </Grid>
            </SpanishGridProvider>

            <Outlet />
        </>
    );
}
