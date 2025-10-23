// API para otros contenidos - funciones mock hasta que se implementen en cms-web-apis
export const getOtrosContenidos = async () => {
  // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
  return [];
};

export const getImagenesOtrosContenidos = async () => {
  // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
  return [];
};

export const getImageDataUrl = async (url: string) => {
  // Función mock - reemplazar con la función real de cms-web-apis cuando esté disponible
  return url;
};

// Tipo mock para MediaEntity
export interface MediaEntity {
  idMediaEntity: number;
  nombre: string;
  url: string;
  tipo: string;
  fechaCreacion: string;
}
