import ServicesMongoDao from "../dao/mongo/services.mongo.dao.js";
import ServicesRepository from "../repositories/services.repository.js";
import ServicesService from "../services/services.service.js";

const servicesDao = new ServicesMongoDao();
const servicesRepository = new ServicesRepository(servicesDao);
const servicesService = new ServicesService(servicesRepository);

export { servicesRepository, servicesService };