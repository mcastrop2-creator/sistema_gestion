import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Ponemos la URL directa aquí. 
    // Nota: Usar 127.0.0.1 es más seguro que localhost en XAMPP con Node.js
    url: "mysql://root:@127.0.0.1:3306/gestion_db",
  },
});