const { PORT, NODE_ENV, MONGODB_URI } = process.env;

if (!PORT || !NODE_ENV || !MONGODB_URI) {
  throw new Error("Configurar PORT, NODE_ENV y MONGODB_URI en el archivo .env");
}

export default {
  port: Number(PORT),
  nodeEnv: NODE_ENV,
  mongoUri: MONGODB_URI,
};