// Configuración para cms-web-apis - Microservicio de Contenidos
// Funciones mock hasta que se implementen en cms-web-apis

// Interfaces para el microservicio de contenidos
export interface Contenido {
  id?: number;
  titulo?: string;
  contenido?: string;
  categoria?: string;
  estado?: string;
  fechaCreacion?: string;
  fechaModificacion?: string;
  autor?: string;
}

export interface Categoria {
  id?: number;
  nombre?: string;
  descripcion?: string;
  activa?: boolean;
}

export interface Plantilla {
  id?: number;
  nombre?: string;
  contenido?: string;
  tipo?: string;
  activa?: boolean;
}

// Funciones mock para contenidos
export const getContenidosAPI = async () => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return [];
  } catch (error) {
    console.error('Error al obtener contenidos:', error);
    throw error;
  }
};

export const crearContenidoAPI = async (contenido: Contenido) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { id: Date.now(), ...contenido };
  } catch (error) {
    console.error('Error al crear contenido:', error);
    throw error;
  }
};

export const actualizarContenidoAPI = async (id: number, contenido: Contenido) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { id, ...contenido };
  } catch (error) {
    console.error('Error al actualizar contenido:', error);
    throw error;
  }
};

export const eliminarContenidoAPI = async (id: number) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { success: true, id };
  } catch (error) {
    console.error('Error al eliminar contenido:', error);
    throw error;
  }
};

// Funciones mock para categorías
export const getCategoriasAPI = async () => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return [];
  } catch (error) {
    console.error('Error al obtener categorías:', error);
    throw error;
  }
};

export const crearCategoriaAPI = async (categoria: Categoria) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { id: Date.now(), ...categoria };
  } catch (error) {
    console.error('Error al crear categoría:', error);
    throw error;
  }
};

export const actualizarCategoriaAPI = async (id: number, categoria: Categoria) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { id, ...categoria };
  } catch (error) {
    console.error('Error al actualizar categoría:', error);
    throw error;
  }
};

export const eliminarCategoriaAPI = async (id: number) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { success: true, id };
  } catch (error) {
    console.error('Error al eliminar categoría:', error);
    throw error;
  }
};

// Funciones mock para plantillas
export const getPlantillasAPI = async () => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return [];
  } catch (error) {
    console.error('Error al obtener plantillas:', error);
    throw error;
  }
};

export const crearPlantillaAPI = async (plantilla: Plantilla) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { id: Date.now(), ...plantilla };
  } catch (error) {
    console.error('Error al crear plantilla:', error);
    throw error;
  }
};

export const actualizarPlantillaAPI = async (id: number, plantilla: Plantilla) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { id, ...plantilla };
  } catch (error) {
    console.error('Error al actualizar plantilla:', error);
    throw error;
  }
};

export const eliminarPlantillaAPI = async (id: number) => {
  try {
    // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
    return { success: true, id };
  } catch (error) {
    console.error('Error al eliminar plantilla:', error);
    throw error;
  }
};
