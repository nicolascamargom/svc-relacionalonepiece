import dotenv from "dotenv";
import db from "./db.js"; // ✅ sin llaves, usamos la exportación por defecto

dotenv.config();

const personajes = [
  {
    nombre: "Robin",
    edad: 30,
    altura: 188,
    peso: 64,
    imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRLyrsT43SC1Arg09tZnvQhgLsyUEYar_Lmw&s"
  },
  {
    nombre: "Brook",
    edad: 90,
    altura: 266,
    peso: 388,
    imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_NiiAuGl3Az1Qy0VSW3Tnf3WHjQBVXP_dug&s"
  },
  {
    nombre: "Boa Hancock",
    edad: 31,
    altura: 191,
    peso: 75,
    imageurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvRc28Wzrz22M79OHI7nJpsfM1Z7Do-BhMQA&s"
  },
 
];

(async () => {
  try {
    console.log("🌍 Conectando a PostgreSQL Railway...");

    await db.query(`
      CREATE TABLE IF NOT EXISTS personajes_rel (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(200) NOT NULL,
        edad INT,
        altura NUMERIC,
        peso NUMERIC,
        imageurl TEXT NOT NULL
      );
    `);
    console.log("✅ Tabla verificada");

    await db.query("DELETE FROM personajes_rel;");
    console.log("🗑️ Datos anteriores eliminados");

    for (const p of personajes) {
      await db.query(
        "INSERT INTO personajes_rel (nombre, edad, altura, peso, imageurl) VALUES ($1, $2, $3, $4, $5)",
        [p.nombre, p.edad, p.altura, p.peso, p.imageurl]
      );
      console.log(`✅ Insertado: ${p.nombre}`);
    }

    const { rows } = await db.query("SELECT COUNT(*) FROM personajes_rel");
    console.log(`📊 Total personajes: ${rows[0].count}`);
  } catch (err) {
    console.error("❌ Error al insertar:", err);
  } finally {
    await db.end();
    console.log("🔌 Conexión cerrada");
  }
})();
