const fs = require("fs");
const path = require("path");

const imagesDir = path.join(__dirname, "public/images");

fs.readdir(imagesDir, (err, files) => {
  if (err) {
    console.error("Error leyendo la carpeta:", err);
    return;
  }

  files.forEach((file) => {
    const oldPath = path.join(imagesDir, file);
    const newFileName = file
      .toLowerCase()                // todo minúsculas
      .replace(/\s+/g, "_")         // espacios → guión bajo
      .replace(/[^a-z0-9_.-]/g, ""); // quita caracteres raros

    const newPath = path.join(imagesDir, newFileName);

    if (oldPath !== newPath) {
      fs.rename(oldPath, newPath, (err) => {
        if (err) {
          console.error("Error renombrando", file, ":", err);
        } else {
          console.log(`✅ Renombrado: ${file} ➝ ${newFileName}`);
        }
      });
    }
  });
});
