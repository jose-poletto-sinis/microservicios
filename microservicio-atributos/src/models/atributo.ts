export interface IAtributo {
  id: string;
  nombre: string;
  descripcion: string;
  tipo: 'texto' | 'numero' | 'fecha' | 'booleano' | 'lista' | 'archivo' | 'imagen';
  categoria: string;
  requerido: boolean;
  valoresPermitidos?: string[];
  valorPorDefecto?: any;
  configuracion: {
    longitudMaxima?: number;
    longitudMinima?: number;
    valorMinimo?: number;
    valorMaximo?: number;
    formato?: string;
    extensionesPermitidas?: string[];
    tamanioMaximo?: number; // en bytes
  };
  metadatos: {
    etiquetas: string[];
    version: string;
    autor: string;
    fechaCreacion: string;
    fechaActualizacion: string;
  };
  activo: boolean;
}

export interface IReglaValidacion {
  id: string;
  atributoId: string;
  nombre: string;
  descripcion: string;
  tipo: 'requerido' | 'formato' | 'rango' | 'longitud' | 'personalizada';
  configuracion: {
    expresion?: string; // Para validaciones personalizadas
    mensaje?: string;
    severidad: 'error' | 'warning' | 'info';
  };
  activa: boolean;
  fechaCreacion: string;
  fechaActualizacion: string;
}

export interface IResultadoValidacion {
  valido: boolean;
  errores: string[];
  advertencias: string[];
  informacion: string[];
  valorProcesado?: any;
}

export interface IFiltrosAtributos {
  pagina: number;
  limite: number;
  categoria?: string;
  tipo?: string;
  activo?: boolean;
  busqueda?: string;
}

export interface IRespuestaPaginada<T> {
  atributos: T[];
  total: number;
  pagina: number;
  limite: number;
  paginas: number;
}
