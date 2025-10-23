import { IReglaValidacion } from '../models/atributo';

// Almacenamiento en memoria para reglas de validación
class AlmacenamientoValidacion {
  private static reglas: Map<string, IReglaValidacion> = new Map();

  static obtenerTodas(): IReglaValidacion[] {
    return Array.from(this.reglas.values());
  }

  static obtenerPorId(id: string): IReglaValidacion | null {
    return this.reglas.get(id) || null;
  }

  static obtenerPorAtributo(atributoId: string): IReglaValidacion[] {
    return Array.from(this.reglas.values())
      .filter(regla => regla.atributoId === atributoId);
  }

  static crear(regla: IReglaValidacion): IReglaValidacion {
    this.reglas.set(regla.id, regla);
    return regla;
  }

  static actualizar(id: string, regla: IReglaValidacion): IReglaValidacion | null {
    if (!this.reglas.has(id)) {
      return null;
    }
    this.reglas.set(id, regla);
    return regla;
  }

  static eliminar(id: string): boolean {
    return this.reglas.delete(id);
  }
}

export class ValidacionRepository {
  public async obtenerReglasPorAtributo(atributoId: string): Promise<IReglaValidacion[]> {
    return AlmacenamientoValidacion.obtenerPorAtributo(atributoId);
  }

  public async obtenerReglaPorId(id: string): Promise<IReglaValidacion | null> {
    return AlmacenamientoValidacion.obtenerPorId(id);
  }

  public async crearRegla(regla: IReglaValidacion): Promise<IReglaValidacion> {
    return AlmacenamientoValidacion.crear(regla);
  }

  public async actualizarRegla(id: string, regla: IReglaValidacion): Promise<IReglaValidacion | null> {
    return AlmacenamientoValidacion.actualizar(id, regla);
  }

  public async eliminarRegla(id: string): Promise<boolean> {
    return AlmacenamientoValidacion.eliminar(id);
  }
}
