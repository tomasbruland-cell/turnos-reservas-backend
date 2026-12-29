import path from "node:path";
import express from "express";
import { engine } from "express-handlebars";
import servicesRouter from "./src/routes/services.router.js";
import bookingsRouter from "./src/routes/bookings.router.js";
import viewsRouter from "./src/routes/views.router.js";

const app = express();

app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "src", "public")));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(import.meta.dirname, "src", "views"));

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "success", message: "API funcionando" });
});

app.use("/", viewsRouter);
app.use("/api/services", servicesRouter);
app.use("/api/bookings", bookingsRouter);

app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Ruta no encontrada" });
});

export default app;