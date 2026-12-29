import { servicesService } from "../config/dependencies.js";

function handleError(error, res) {
  const badRequest =
    error.code === "VALIDATION_ERROR" ||
    error.name === "ValidationError" ||
    error.name === "CastError";

  if (badRequest) {
    return res.status(400).json({ status: "error", message: error.message });
  }
  console.error(error);
  return res.status(500).json({ status: "error", message: "Error interno" });
}

function notFound(res) {
  return res.status(404).json({ status: "error", message: "Servicio no encontrado" });
}

export const getServices = async (req, res) => {
  try {
    const result = await servicesService.getPaginatedServices(req.query);
    res.status(200).json({ status: "success", ...result });
  } catch (error) {
    handleError(error, res);
  }
};

export const getServiceById = async (req, res) => {
  try {
    const service = await servicesService.getServiceById(req.params.id);
    if (!service) return notFound(res);
    res.status(200).json({ status: "success", payload: service });
  } catch (error) {
    handleError(error, res);
  }
};

export const createService = async (req, res) => {
  try {
    const service = await servicesService.addService(req.body);
    req.app.get("io")?.emit("servicesUpdated");
    res.status(201).json({ status: "success", payload: service });
  } catch (error) {
    handleError(error, res);
  }
};

export const updateService = async (req, res) => {
  try {
    const service = await servicesService.updateService(req.params.id, req.body);
    if (!service) return notFound(res);
    req.app.get("io")?.emit("servicesUpdated");
    res.status(200).json({ status: "success", payload: service });
  } catch (error) {
    handleError(error, res);
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await servicesService.deleteService(req.params.id);
    if (!service) return notFound(res);
    req.app.get("io")?.emit("servicesUpdated");
    res.status(200).json({ status: "success", payload: service });
  } catch (error) {
    handleError(error, res);
  }
};