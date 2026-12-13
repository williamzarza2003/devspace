# DEVSPACE

[Español](#español) · [English](#english)

Demo: https://devspace-william.pages.dev/

![Resumen con el total de tecnologías y la cantidad por categoría](docs/screenshots/dashboard.png)

## Español

DEVSPACE es una app en React donde anoto las tecnologías que uso y las que quiero aprender. Cada una es una tarjeta con nombre, categoría y una descripción corta. No tiene backend: todo se guarda en `localStorage`, así que funciona sin cuenta y sin servidor.

La hice para practicar React con TypeScript en algo que yo mismo uso.

### Capturas

![Formulario para agregar una tecnología y botones de exportar e importar](docs/screenshots/formulario.png)

![Lista de tecnologías en tarjetas, con búsqueda y orden](docs/screenshots/tecnologias.png)

### Qué se puede hacer

- Agregar, editar y eliminar tecnologías. No deja repetir nombres (no importa si están en mayúscula o minúscula).
- Buscar por nombre y filtrar por categoría: lenguaje, framework, herramienta o base de datos.
- Ordenar por nombre (A a Z o Z a A), por categoría o como se fueron cargando. El orden elegido queda guardado.
- Ver cuántas tecnologías hay en total y por categoría.
- Bajar la lista en un archivo JSON y volver a cargarla después. Antes de importar se revisa el archivo y se pide confirmación.
- Volver a la lista de ejemplo.
- Antes de borrar, importar o volver a la lista de ejemplo, aparece un aviso para confirmar.

### Tecnologías

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 6
- [Vite](https://vite.dev/) 8
- [ESLint](https://eslint.org/) 10 con `typescript-eslint`, `react-hooks` y `react-refresh`
- [Vitest](https://vitest.dev/) para las pruebas
- [Prettier](https://prettier.io/) para el formato

### Cómo correrlo

Necesitás [Node.js](https://nodejs.org/) (una versión LTS reciente) y npm.

```bash
git clone https://github.com/williamzarza2003/devspace.git
cd devspace
npm install
npm run dev
```

Vite te muestra la dirección en la terminal (por defecto `http://localhost:5173`).

### Scripts

| Script                 | Qué hace                                                 |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Levanta el servidor de desarrollo.                       |
| `npm run build`        | Revisa los tipos (`tsc -b`) y genera el build en `dist`. |
| `npm run lint`         | Corre ESLint.                                            |
| `npm run preview`      | Sirve el build de producción en local.                   |
| `npm run test`         | Corre las pruebas con Vitest.                            |
| `npm run test:watch`   | Corre las pruebas y las repite al guardar.               |
| `npm run format`       | Formatea el código con Prettier.                         |
| `npm run format:check` | Revisa el formato sin cambiar archivos.                  |

### Estructura

```
src/
├── components/        # Componentes de la interfaz
│   ├── Header.tsx
│   ├── DashboardStats.tsx
│   ├── TechnologyForm.tsx
│   ├── EditTechnologyForm.tsx
│   ├── TechnologyFilters.tsx
│   ├── InfoCard.tsx
│   ├── ConfirmModal.tsx
│   └── Notification.tsx
├── data/
│   └── initialTechnologies.ts  # Lista de ejemplo
├── hooks/
│   └── useTechnologies.ts   # Estado y acciones
├── types/
│   └── technology.ts        # Tipos (Technology, SortOrder, ...)
├── utils/
│   ├── technologies.ts      # Filtro, orden y validación
│   ├── technologies.test.ts # Pruebas
│   └── downloadJson.ts      # Descarga del JSON
├── App.tsx            # Arma la pantalla
├── App.css / index.css
└── main.tsx
```

### Decisiones técnicas

- El estado y las acciones están en un hook, `useTechnologies`. `App.tsx` solo arma la pantalla.
- El filtro, el orden y la validación son funciones sin React, en `utils/`. Así las pude probar con Vitest sin montar componentes.
- Sin backend. `localStorage` hace fácil publicar la app y que ande sin internet. La contra es que los datos quedan en ese navegador.
- El JSON que se importa puede venir con cualquier cosa, por eso se revisa la forma, las categorías y los nombres repetidos antes de ofrecer la importación. Lo que se lee de `localStorage` también se valida.
- Borrar, importar y volver a la lista de ejemplo reemplazan datos, por eso piden confirmación.
- TypeScript en modo estricto, con tipos para `Technology`, `NotificationData` y `SortOrder`.

### Limitaciones

- Los datos quedan solo en el navegador. No se pasan a otro dispositivo y se pierden si borrás los datos del sitio.
- El nombre de la tecnología funciona como identificador, por eso no se puede repetir.
- Las pruebas cubren la lógica, todavía no los componentes.
- No hay usuarios ni inicio de sesión.

### Lo que quiero agregar

- Pruebas de componentes con Testing Library.
- Guardar los datos en un backend o en la nube.
- Un id propio para cada tecnología en vez de usar el nombre.
- Mejor manejo del foco en los modales y que los lectores de pantalla lean los avisos.
- CI con GitHub Actions para lint, pruebas y build.

### Autor

William Zarza, estudiante de Ingeniería en Informática en Ciudad del Este. GitHub: [@williamzarza2003](https://github.com/williamzarza2003)

---

## English

DEVSPACE is a React app where I keep a list of the technologies I use and the ones I want to learn. Each one is a card with a name, a category and a short description. There is no backend. The data is saved in `localStorage`, so you don't need an account or a server.

I made it to practice React with TypeScript on something I use myself. The app text is in Spanish.

### Screenshots

The screenshots are above, in the Spanish section.

### Features

- Add, edit and delete technologies. Names can't repeat (upper or lower case doesn't matter).
- Search by name and filter by category: language, framework, tool or database.
- Sort by name (A to Z or Z to A), by category, or in the order you added them. The app remembers your choice.
- See the total and the count for each category.
- Download the list as a JSON file and load it again later. The file is checked first, and you confirm before it replaces your list.
- Go back to the example list.
- Delete, import and "go back to the example list" ask for confirmation first.

### Tech stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 6
- [Vite](https://vite.dev/) 8
- [ESLint](https://eslint.org/) 10 with `typescript-eslint`, `react-hooks` and `react-refresh`
- [Vitest](https://vitest.dev/) for tests
- [Prettier](https://prettier.io/) for formatting

### How to run it

You need [Node.js](https://nodejs.org/) (a recent LTS version) and npm.

```bash
git clone https://github.com/williamzarza2003/devspace.git
cd devspace
npm install
npm run dev
```

Vite shows the address in the terminal (by default `http://localhost:5173`).

### Scripts

| Script                 | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Starts the dev server.                        |
| `npm run build`        | Checks types (`tsc -b`) and builds to `dist`. |
| `npm run lint`         | Runs ESLint.                                  |
| `npm run preview`      | Serves the production build locally.          |
| `npm run test`         | Runs the tests with Vitest.                   |
| `npm run test:watch`   | Runs the tests again when you save.           |
| `npm run format`       | Formats the code with Prettier.               |
| `npm run format:check` | Checks the format without changing files.     |

### Technical decisions

- State and actions live in one hook, `useTechnologies`. `App.tsx` only builds the page.
- Filter, sort and validation are plain functions in `utils/`, without React. This way I can test them with Vitest.
- No backend. `localStorage` makes the app easy to deploy and it works offline. The downside is that the data stays in that browser.
- An imported JSON file can contain anything, so the app checks the shape, the categories and repeated names before it offers the import. Data read from `localStorage` is checked too.
- Delete, import and reset replace data, so they ask for confirmation.
- TypeScript in strict mode, with types for `Technology`, `NotificationData` and `SortOrder`.

### Limitations

- The data stays in the browser. It doesn't sync between devices, and it is lost if you clear the site data.
- The technology name works as the id, so it can't repeat.
- Tests cover the logic, not the components yet.
- No users or login.

### What I want to add

- Component tests with Testing Library.
- Save the data in a backend or in the cloud.
- A real id for each technology instead of the name.
- Better focus handling in the modals, and screen readers reading the messages.
- CI with GitHub Actions for lint, tests and build.

### Author

William Zarza, Informatics Engineering student in Ciudad del Este, Paraguay. GitHub: [@williamzarza2003](https://github.com/williamzarza2003)
