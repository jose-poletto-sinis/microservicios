import { IAtributo, IFiltrosAtributos, IRespuestaPaginada } from '../models/atributo';
import { AtributosRepository } from '../repositories/atributosRepository';

export class AtributosService {
  private atributosRepository: AtributosRepository;

  constructor() {
    this.atributosRepository = new AtributosRepository();
  }

  public async obtenerTodos(filtros: IFiltrosAtributos): Promise<IRespuestaPaginada<IAtributo>> {
    return await this.atributosRepository.obtenerTodos(filtros);
  }

  public async obtenerPorId(id: string): Promise<IAtributo | null> {
    return await this.atributosRepository.obtenerPorId(id);
  }

  public async crear(atributoData: Omit<IAtributo, 'id' | 'fechaCreacion' | 'fechaActualizacion'>): Promise<IAtributo> {
    const nuevoAtributo: IAtributo = {
      ...atributoData,
      id: this.generarId(),
      metadatos: {
        ...atributoData.metadatos,
        fechaCreacion: new Date().toISOString(),
        fechaActualizacion: new Date().toISOString()
      }
    };

    return await this.atributosRepository.crear(nuevoAtributo);
  }

  public async actualizar(id: string, atributoData: Partial<IAtributo>): Promise<IAtributo | null> {
    const atributoExistente = await this.atributosRepository.obtenerPorId(id);
    
    if (!atributoExistente) {
      return null;
    }

    const atributoActualizado: IAtributo = {
      ...atributoExistente,
      ...atributoData,
      id,
      metadatos: {
        ...atributoExistente.metadatos,
        ...atributoData.metadatos,
        fechaActualizacion: new Date().toISOString()
      }
    };

    return await this.atributosRepository.actualizar(id, atributoActualizado);
  }

  public async eliminar(id: string): Promise<boolean> {
    return await this.atributosRepository.eliminar(id);
  }

  public async obtenerPorCategoria(categoria: string): Promise<IAtributo[]> {
    return await this.atributosRepository.obtenerPorCategoria(categoria);
  }

  public async obtenerPorTipo(tipo: string): Promise<IAtributo[]> {
    return await this.atributosRepository.obtenerPorTipo(tipo);
  }

  private generarId(): string {
    return `attr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
