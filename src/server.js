import express from "express";
import { env } from "./config/env.js";
import pool from "./config/db.js";
import router from "./routers/index.js";
import { migrate } from "./utils/migrate.js";

const app = express();

app.use(express.json());
app.get("/", (req, res) => res.json({ message: "lms", base: "/api/v1" }));
app.use("/api/v1", router);

app.use((req, res) => {
  res.status(404).json({ status: 404, message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ status: 400, message: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ status: 500, message: "Internal server error" });
});

async function connectDatabase() {
  try {
    const { rows } = await pool.query("SELECT current_database() AS name");
    console.log(`Baza: ${rows[0].name}`);
  } catch (err) {
    console.error("Bazaga ulanib bo'lmadi:", err.message);
    console.error("Tekshiring: PostgreSQL yoniqmi? .env dagi DB_USER, DB_PASSWORD, DB_NAME to'g'rimi?");
    process.exit(1);
  }
}

function listen() {
  const server = app.listen(env.port, () => {
    console.log(`Server http://localhost:${env.port} da ishlayapti`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`${env.port}-port band. Eski serverni to'xtating (Ctrl+C) yoki .env da PORT ni o'zgartiring.`);
    } else {
      console.error(err);
    }
    process.exit(1);
  });
}

async function start() {
  await connectDatabase();
  await migrate();
  console.log("Jadvallar tayyor");
  console.log(`Token tekshiruvi: ${env.authRequired ? "YOQILGAN" : "O'CHIQ"}`);
  listen();
}

process.on("unhandledRejection", (err) => console.error("Kutilmagan xato:", err));

start();
