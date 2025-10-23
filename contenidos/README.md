# Contenidos CMS

Microservicio de gestión de contenidos para el sistema CMS.

## Características

- Gestión de contenidos
- Gestión de categorías
- Gestión de plantillas
- Interfaz con Kendo UI
- Integración con cms-web-apis

## Estructura

```
contenidos/
├── app/
│   ├── api/           # APIs del microservicio
│   ├── components/     # Componentes reutilizables
│   ├── routes/        # Rutas de la aplicación
│   ├── app.css        # Estilos globales
│   └── root.tsx       # Componente raíz
├── public/            # Archivos estáticos
├── package.json       # Dependencias
├── tsconfig.json      # Configuración TypeScript
└── react-router.config.ts  # Configuración React Router
```

## Desarrollo

```bash
# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# Construir para producción
pnpm build

# Verificar tipos
pnpm typecheck
```

## Puerto

El microservicio se ejecuta en el puerto **3002**.

