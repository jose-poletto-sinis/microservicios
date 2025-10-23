// API para tipos de contenido - usar tipos de cms-web-apis directamente
import { getTipoContenidoURL } from 'cms-web-apis';

// Re-exportar la función desde cms-web-apis
export { getTipoContenidoURL as getTiposContenido };

// Exportar el tipo desde cms-web-apis
export type { TipoContenidoURL as TipoContenido } from 'cms-web-apis';
