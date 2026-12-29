import express from "express";
import servicesRouter from "./src/routes/services.router.js";
import bookingsRouter from "./src/routes/bookings.router.js";

const app = express();

app.use(express.json()); // 

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "success", message: "API funcionando" });
});

app.use("/api/services", servicesRouter);

app.use("/api/bookings", bookingsRouter);

app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Ruta no encontrada" });
}); 

export default app;