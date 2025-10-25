# Express + Morgan (minimal)

Proyecto ejemplo: Node.js con Express y Morgan, organizado en `src/app.js`.

Requisitos
- Node.js 14+ (Windows)

Instalación
En PowerShell (ejecutar en la raíz del proyecto):

```powershell
npm install
```

Ejecutar

```powershell
npm start
# o
node src/app.js
```

Probar la ruta raíz (PowerShell):

```powershell
Invoke-RestMethod -Uri http://localhost:3000 -UseBasicParsing
```

Archivos principales
- `src/app.js`: crea la aplicación Express y configura Morgan.
- `package.json`: script `start`.

.gitignore
- `node_modules/` está ignorado.

Licencia: MIT
