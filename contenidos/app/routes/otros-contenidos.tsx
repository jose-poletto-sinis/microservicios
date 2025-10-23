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
import { getImagenesOtrosContenidos, getImageDataUrl, type MediaEntity } from '../api/otros-contenidos';
//COMPONENTS


const CustomImageCell = (props: any) => {
    const mediaEntity: MediaEntity = props.dataItem;
    const imageUrl = getImageDataUrl(mediaEntity);
    
    return (
        <td>
            {imageUrl ? (
                <img 
                    src={imageUrl} 
                    alt="imagen"
                    style={{ height: 200, width: 200 }}
                />
            ) : (
                <span style={{ color: '#999' }}>Sin imagen</span>
            )}
        </td>
    );
};

const CustomCellAction = (props: any) => {
    const navigate = useNavigate();
    return (
        <td {...props.tdProps}>
            <Button onClick={() => {
                const dataItem = props.dataItem;
                navigate(`eliminar/${dataItem.idMediaEntity}?nombre=${encodeURIComponent(dataItem.nombre)}`);
            }}>
                Borrar
            </Button>
        </td>
    );
};

export default function CMSOtrosContenidos() {
    const navigate = useNavigate();
    const location = useLocation();
    const [data, setData] = useState<MediaEntity[]>([]);
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    const loadData = () => {
        setLoading(true);
        setProgress(0);
        
        // Fase 1: Llegar a 50% rápido, subir 1% por segundo
        const phase1Interval = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + 1; // 1% cada vez
                if (newProgress >= 50) {
                    clearInterval(phase1Interval);
                    startPhase2();
                    return 50;
                }
                return newProgress;
            });
        }, 1000); // Cada 1 segundo (1% por segundo)
        
        const startPhase2 = () => {
            // Fase 2: Subir 1% por segundo hasta 99%
            const phase2Interval = setInterval(() => {
                setProgress(prev => {
                    const newProgress = prev + 1;
                    if (newProgress >= 99) {
                        clearInterval(phase2Interval);
                        return 99;
                    }
                    return newProgress;
                });
            }, 1000); // Cada 1 segundo
        };

        getImagenesOtrosContenidos()
            .then((response: any) => {
                if (Array.isArray(response)) {
                    setData(response);
                } else {
                    setData([]);
                }
            })
            .catch(() => setData([]))
            .finally(() => {
                // Solo llegar al 100% cuando realmente vaya a aparecer la pantalla
                setProgress(100);
                setTimeout(() => {
                    setLoading(false);
                    setProgress(0);
                }, 500); // Un poco más de tiempo para ver el 100%
            });
    };

    // Cargar datos inicialmente
    useEffect(() => {
        loadData();
    }, []);

    // Recargar datos cuando cambia la ruta
    useEffect(() => {
        if (location.pathname === '/CMSOtrosContenidos') {
            loadData();
        }
    }, [location.pathname]);

    const handleNuevaImagen = () => {
        // Navegar a la ruta de agregar imagen
        navigate('agregar');
    };

    return (
        <>
            {/* Barra de progreso superior */}
            {loading && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '3px',
                    backgroundColor: '#f0f0f0',
                    zIndex: 9999
                }}>
                    <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        background: 'linear-gradient(90deg, #28A745, #20c997)',
                        transition: 'width 0.3s ease',
                        boxShadow: '0 0 10px rgba(40, 167, 69, 0.5)'
                    }}></div>
                </div>
            )}

            {loading ? (
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '400px',
                    flexDirection: 'column',
                    gap: '20px'
                }}>
                    {/* Snack de carga con barra de progreso */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        padding: '20px 30px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        border: '1px solid #e0e0e0',
                        minWidth: '300px',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            fontSize: '16px',
                            color: '#333',
                            fontWeight: '500',
                            marginBottom: '16px'
                        }}>
                            Cargando contenido...
                        </div>
                        
                        {/* Barra de progreso */}
                        <div style={{
                            width: '100%',
                            height: '6px',
                            backgroundColor: '#f0f0f0',
                            borderRadius: '3px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '100%',
                                width: `${progress}%`,
                                background: 'linear-gradient(90deg, #28A745, #20c997)',
                                transition: 'width 0.3s ease',
                                borderRadius: '3px'
                            }}></div>
                        </div>
                        
                        <div style={{
                            fontSize: '12px',
                            color: '#666',
                            marginTop: '8px'
                        }}>
                            {Math.round(progress)}%
                        </div>
                    </div>
                </div>
            ) : (
              
                    <Grid
                        style={{ height: '750px', marginTop: '20px' }}
                        data={data}
                        dataItemKey="idMediaEntity"
                        sortable={true}
                        columnMenu={GridColumnMenuFilter}
                        navigatable={true}
                        columnMenuIcon={filterIcon}
                    >
                        <GridToolbar>
                            <Button type="button" onClick={handleNuevaImagen}>
                                Agregar Imagen
                            </Button>
                        </GridToolbar>
                        <GridColumn 
                            title="Imagen" 
                            width={260} 
                            cells={{ data: CustomImageCell }}
                            filterable={false}
                        />
                        <GridColumn field="idMediaEntity" title="idMediaEntity" width={200} filter="numeric" />
                        <GridColumn field="nombre" title="nombre" width={320} />
                        <GridColumn field="tipoContenido" title="tipoContenido" width={260} />
                        <GridColumn field="mimeType" title="Mime Type" width={260} />
                    <GridColumn cells={{ data: CustomCellAction }} title="Acciones" width={200} filterable={false} />
                </Grid>
            
            )}

            <Outlet />
        </>
    );
}

