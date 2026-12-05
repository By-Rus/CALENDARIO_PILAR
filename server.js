const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const port = Number(process.env.PORT) || 5500;
const publicFiles = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/sorpresa.html", "sorpresa.html"],
  ["/estilos.css", "estilos.css"],
  ["/calendario.js", "calendario.js"],
  ["/rompecabezas-dia-1.js", "rompecabezas-dia-1.js"],
  ["/carrusel-dia-2.js", "carrusel-dia-2.js"],
  ["/ilustraciones-mascotas.js", "ilustraciones-mascotas.js"],
  ["/raspa-dia-3.js", "raspa-dia-3.js"],
  ["/coche-dia-4.js", "coche-dia-4.js"],
  ["/formulario-dia-5.js", "formulario-dia-5.js"],
  ["/imagenes/Dia_1.jpg", "imagenes/Dia_1.jpg"],
  ["/imagenes/Dia3/Dia_3.jpg", "imagenes/Dia3/Dia_3.jpg"],
  ["/imagenes/Dia4/Dia_4_1_optimizada.jpg", "imagenes/Dia4/Dia_4_1_optimizada.jpg"],
  ["/imagenes/Dia4/Dia_4_2_optimizada.jpg", "imagenes/Dia4/Dia_4_2_optimizada.jpg"],
  ["/imagenes/Dia4/Dia_4_3_optimizada.jpg", "imagenes/Dia4/Dia_4_3_optimizada.jpg"],
  ["/imagenes/Dia4/Dia_4_4_optimizada.jpg", "imagenes/Dia4/Dia_4_4_optimizada.jpg"],
  ["/imagenes/Dia2/Dia_2_1.jpg", "imagenes/Dia2/Dia_2_1.jpg"],
  ["/imagenes/Dia2/Dia_2_2.jpg", "imagenes/Dia2/Dia_2_2.jpg"],
  ["/imagenes/Dia2/Dia_2_3.jpg", "imagenes/Dia2/Dia_2_3.jpg"],
  ["/imagenes/Dia2/Dia_2_4.jpg", "imagenes/Dia2/Dia_2_4.jpg"],
  ["/imagenes/Dia2/Dia_2_5.jpg", "imagenes/Dia2/Dia_2_5.jpg"],
  ["/imagenes/Dia2/Dia_2_6.jpg", "imagenes/Dia2/Dia_2_6.jpg"],
  ["/imagenes/Dia2/Dia_2_7.jpg", "imagenes/Dia2/Dia_2_7.jpg"],
  ["/imagenes/Dia2/Dia_2_8.jpg", "imagenes/Dia2/Dia_2_8.jpg"],
  ["/imagenes/Dia2/Dia_2_9.jpg", "imagenes/Dia2/Dia_2_9.jpg"],
  ["/imagenes/Dia2/Dia_2_10.jpg", "imagenes/Dia2/Dia_2_10.jpg"],
  ["/imagenes/Dia2/Dia_2_11.jpg", "imagenes/Dia2/Dia_2_11.jpg"],
  ["/imagenes/Dia2/Dia_2_12.jpg", "imagenes/Dia2/Dia_2_12.jpg"],
  ["/imagenes/Dia2/Dia_2_13.jpg", "imagenes/Dia2/Dia_2_13.jpg"],
]);
const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".jpg", "image/jpeg"],
]);

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const filename = publicFiles.get(pathname);

  if (request.method !== "GET" || !filename) {
    response.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    });
    response.end("Not found");
    return;
  }

  const filePath = path.join(__dirname, filename);
  fs.readFile(filePath, (error, file) => {
    if (error) {
      console.error(`No se pudo leer ${filePath}:`, error);
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("No se pudo cargar el archivo.");
      return;
    }

    const contentType = contentTypes.get(path.extname(filename));
    const headers = {
      "Content-Type": contentType,
      "Cache-Control": "no-store",
    };
    if (path.extname(filename) === ".jpg") {
      headers["Cache-Control"] = "public, max-age=604800";
    }

    response.writeHead(200, headers);
    response.end(file);
  });
});

server.on("error", (error) => {
  console.error("No se pudo iniciar el servidor:", error);
  process.exitCode = 1;
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Página disponible en http://127.0.0.1:${port}`);
});
