# 🥗 Dieta 3x1 Frank Suárez & Planner de Presupuesto Semanal

Aplicación web interactiva para la planificación de menús semanales basados en la **Dieta 3x1 de Frank Suárez** (Metabolismo TV) y cálculo de presupuesto semanal estimado de compras.

---

## 🚀 Despliegue en GitHub Pages (Evitar Pantalla en Blanco)

Dado que este proyecto está desarrollado en **React + TypeScript + Vite**, los navegadores web **no pueden ejecutar directamente** los archivos `.tsx` del código fuente cuando se sube a GitHub Pages sin compilar.

Para ver tu aplicación funcionando correctamente en GitHub Pages sin pantalla en blanco:

### Opción 1: Despliegue Automático con GitHub Actions (Recomendado)

1. Sube todo el código a tu repositorio de GitHub.
2. En GitHub, ve a **Settings** (Configuración) de tu repositorio.
3. En el menú lateral izquierdo, selecciona **Pages**.
4. En **Build and deployment** -> **Source**, cambia de `Deploy from a branch` a **`GitHub Actions`**.
5. ¡Listo! El flujo de trabajo que dejamos configurado en `.github/workflows/deploy.yml` compilará la aplicación y la publicará automáticamente cada vez que hagas un push a `main` o `master`.

---

### Opción 2: Compilar Manualmente y Subir la carpeta `dist`

1. En tu terminal ejecuta el comando de compilación:
   ```bash
   npm run build
   ```
2. Esto creará una carpeta llamada **`dist`** que contiene el archivo `index.html` ya procesado con todos los scripts compilados en JavaScript puro.
3. Sube únicamente el **contenido de la carpeta `dist`** a tu rama de GitHub Pages o súbelo directamente.

---

## 💻 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Probar compilación para producción
npm run build
```
