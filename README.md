# Prueba Técnica - Seicho Frontend

Este es un proyecto de prueba técnica para evaluar las habilidades de desarrollo frontend de los candidatos.

## Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **TypeScript** - Tipado estático para JavaScript
- **CSS Modules** - Estilos modulares y responsive
- **ESLint** - Linter con reglas personalizadas

## Estructura del Proyecto

```
prueba-tecnica-next-ts/
├── app/
│   ├── globals.css      # Estilos globales
│   ├── App.css          # Estilos del componente principal
│   ├── layout.tsx       # Layout raíz de la aplicación
│   └── page.tsx         # Página principal
├── next.config.js       # Configuración de Next.js
├── tsconfig.json        # Configuración de TypeScript
├── .eslintrc.json       # Configuración de ESLint
└── package.json         # Dependencias del proyecto
```

## Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## Reglas de Desarrollo

### ESLint Configuration
El proyecto incluye reglas de ESLint personalizadas que deben seguirse:

- **camelcase**: Usar camelCase para variables y funciones
- **quotes**: Usar comillas simples
- **semi**: No usar punto y coma
- **max-len**: Máximo 100 caracteres por línea
- **max-lines-per-function**: Máximo 20 líneas por función
- **max-statements**: Máximo 15 declaraciones por función
- **max-params**: Máximo 5 parámetros por función
- **complexity**: Máximo 5 de complejidad ciclomática

### Convenciones de Código

- Usar **arrow functions** exclusivamente
- Variables en **inglés**
- Código limpio y bien documentado
- Responsive design obligatorio
- Explicar cualquier uso de IA

## Instrucciones para Desarrolladores

### Objetivos de la Prueba

1. **Conectar con Backend**: Implementar comunicación con APIs
2. **Manejo de Estado**: Gestionar estado de la aplicación
3. **Componentes Reutilizables**: Crear componentes modulares
4. **Responsive Design**: Asegurar compatibilidad móvil
5. **TypeScript**: Usar tipado correctamente
6. **Buenas Prácticas**: Código limpio y mantenible

### Criterios de Evaluación

- ✅ **Funcionalidad**: La aplicación funciona correctamente
- ✅ **Código Limpio**: Código legible y bien estructurado
- ✅ **TypeScript**: Uso correcto de tipos
- ✅ **Responsive**: Diseño adaptable a diferentes pantallas
- ✅ **Performance**: Aplicación rápida y eficiente
- ✅ **Documentación**: Código bien comentado y explicado

### Uso de IA

**IMPORTANTE**: El uso de IA está permitido, pero es **OBLIGATORIO** explicar:

1. **Qué herramientas de IA utilizaste**
2. **Qué código fue generado por IA**
3. **Cómo modificaste o adaptaste el código generado**
4. **Qué aprendiste del proceso**

### Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Construcción
npm run build

# Producción
npm run start

# Linting
npm run lint
```

## Contacto

Para cualquier duda sobre la prueba técnica, contacta con el equipo de desarrollo de Seicho.

---

**¡Buena suerte en tu prueba técnica!** 🚀
