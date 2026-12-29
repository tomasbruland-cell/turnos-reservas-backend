import { servicesService } from "../config/dependencies.js";

export const renderServices = async (req, res) => {
  try {
    const result = await servicesService.getPaginatedServices(req.query);
    res.render("services", {
      ...result,
      services: result.payload.map((service) => service.toObject()),
    });
  } catch (error) {
    console.error(error);
    res.status(400).send(error.message);
  }
};