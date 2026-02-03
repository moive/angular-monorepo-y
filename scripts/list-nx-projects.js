const fs = require('fs');
const path = require('path');

/**
 * Función recursiva para imprimir estructura de carpetas solo
 * con indentación tipo árbol.
 */
function printTree(dirPath, prefix = '') {
  if (!fs.existsSync(dirPath)) return;

  const items = fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((item) => item.isDirectory());

  items.forEach((item, index) => {
    const isLast = index === items.length - 1;
    const branch = isLast ? '└─ ' : '├─ ';
    console.log(`${prefix}${branch}${item.name}`);
    // Llamada recursiva con indentación
    printTree(path.join(dirPath, item.name), prefix + (isLast ? '   ' : '│  '));
  });
}

/**
 * Función para listar proyectos de Nx (apps/libs)
 */
function listProjects(baseDir) {
  if (!fs.existsSync(baseDir)) return [];
  return fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({ name: d.name, root: path.join(baseDir, d.name) }));
}

// Listar apps y libs
const apps = listProjects('apps');
const libs = listProjects('libs');

// Imprimir apps
console.log('apps/');
apps.forEach((app) => {
  console.log(`├─ ${app.name}`);
  printTree(app.root, '│  ');
});

// Imprimir libs
console.log('libs/');
libs.forEach((lib) => {
  console.log(`├─ ${lib.name}`);
  printTree(lib.root, '│  ');
});
