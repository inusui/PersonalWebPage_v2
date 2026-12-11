# Portfolio

Página personal de Ricardo Domínguez (Inusui), hecha con Angular 22 y estilos propios en SCSS.

## Instalación

```bash
npm install
npm start
```

La app queda en `http://localhost:4200`.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo (`ng serve`) |
| `npm run build:prod` | Build de producción con prerender (SSR) en `dist/inusui` |
| `npm run watch` | Build en modo desarrollo que se recompila al guardar |
| `npm test` | Pruebas unitarias |
| `npm run serve:ssr:inusui` | Sirve el build con el servidor SSR |

## Despliegue

El despliegue es automático: al hacer merge (push) a `master`, el workflow [deploy.yml](.github/workflows/deploy.yml) compila el proyecto y lo publica en Firebase Hosting (`dist/inusui/browser`).

Para desplegar a mano:

```bash
npm install -g firebase-tools
firebase login
npm run build:prod
firebase deploy
```

## Tecnologías

- Angular 22 (standalone components, signals, SSR con prerender)
- Bootstrap 5.3.3, solo para grilla y utilidades; se importa en [app.component.scss](src/app/app.component.scss)
- [PrimeIcons](https://primeng.org/icons) y [Material Design Icons](https://pictogrammers.com/library/mdi/) para los íconos
- Componentes y estilos propios (sin PrimeNG): chips, tooltips, tarjetas y visor de certificados

## Estructura

- [src/app/components/](src/app/components/): `banner` (hero), `experience`, `projects` y `certificates`
- [src/app/common/styles/](src/app/common/styles/): variables de color (`_variables.scss`), estilos base, chips, tooltips e íconos propios
- [src/data/](src/data/): contenido en JSON (proyectos, habilidades y certificados)
- [src/assets/](src/assets/): imágenes, íconos y el CV (`res/cv.pdf`)

## Editar el contenido

- **Proyectos:** [src/data/projects.json](src/data/projects.json)
- **Habilidades:** [src/data/skills/](src/data/skills/)
- **Certificados:** [src/data/images.json](src/data/images.json), con la imagen en `src/assets/images/certificates/`
- **Colores:** cambia `$accent` y `$accent-soft` en [_variables.scss](src/app/common/styles/_variables.scss)

## Convenciones

Las dependencias van con versión fija, sin `^` ni `~`. Para instalar:

```bash
npm install --save-exact <paquete>
```
