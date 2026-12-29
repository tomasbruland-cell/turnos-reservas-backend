import { createServer } from "node:http";
import { Server } from "socket.io";
import app from "./app.js";
import envConfig from "./src/config/env.config.js";
import { connectDB } from "./src/config/database.config.js";

const startServer = async () => {
  try {
    await connectDB();
    const httpServer = createServer(app);
    const io = new Server(httpServer);
    app.set("io", io);
    httpServer.listen(envConfig.port, () => {
      console.log(`Servidor en http://localhost:${envConfig.port}`);
    });
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exitCode = 1;
  }
};

startServer();