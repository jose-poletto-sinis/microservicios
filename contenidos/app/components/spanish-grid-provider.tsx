import React from 'react';
import { LocalizationProvider, loadMessages } from '@progress/kendo-react-intl';

// Cargar mensajes en español (ejemplo simplificado)
const esMessages = {
  'kendo.grid.noRecords': 'No hay registros disponibles.',
  'kendo.grid.filter': 'Filtrar',
  'kendo.grid.filterContains': 'Contiene',
  'kendo.grid.filterEq': 'Es igual a',
  'kendo.grid.filterNotEq': 'No es igual a',
  'kendo.grid.filterStartsWith': 'Empieza con',
  'kendo.grid.filterEndsWith': 'Termina con',
  'kendo.grid.filterGte': 'Es mayor o igual que',
  'kendo.grid.filterGt': 'Es mayor que',
  'kendo.grid.filterLte': 'Es menor o igual que',
  'kendo.grid.filterLt': 'Es menor que',
  'kendo.grid.filterNotContains': 'No contiene',
  'kendo.grid.filterIsNull': 'Es nulo',
  'kendo.grid.filterIsNotNull': 'No es nulo',
  'kendo.grid.filterIsEmpty': 'Está vacío',
  'kendo.grid.filterIsNotEmpty': 'No está vacío',
  'kendo.grid.filterBooleanTrue': 'Sí',
  'kendo.grid.filterBooleanFalse': 'No',
  'kendo.grid.clearFilter': 'Limpiar filtro',
  'kendo.grid.and': 'Y',
  'kendo.grid.or': 'O',
  'kendo.grid.columnMenu': 'Menú de columna',
  'kendo.grid.columns': 'Columnas',
  'kendo.grid.sortAscending': 'Ordenar ascendente',
  'kendo.grid.sortDescending': 'Ordenar descendente',
  'kendo.grid.groupPanelEmpty': 'Arrastra un encabezado de columna aquí para agrupar por esa columna',
  'kendo.grid.ungroup': 'Desagrupar',
  'kendo.grid.setColumnPosition': 'Establecer posición de columna',
  'kendo.grid.lockColumn': 'Bloquear columna',
  'kendo.grid.unlockColumn': 'Desbloquear columna',
  'kendo.grid.min': 'Mínimo',
  'kendo.grid.max': 'Máximo',
};

loadMessages(esMessages, 'es-ES');

export const SpanishGridProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <LocalizationProvider language="es-ES">
      {children}
    </LocalizationProvider>
  );
};
