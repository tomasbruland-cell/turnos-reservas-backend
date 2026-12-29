import ServicesMongoDao from "../dao/mongo/services.mongo.dao.js";
import ServicesRepository from "../repositories/services.repository.js";
import ServicesService from "../services/services.service.js";
import BookingsMongoDao from "../dao/mongo/bookings.mongo.dao.js";
import BookingsRepository from "../repositories/bookings.repository.js";
import BookingsService from "../services/bookings.service.js";

const servicesDao = new ServicesMongoDao();
const servicesRepository = new ServicesRepository(servicesDao);
const servicesService = new ServicesService(servicesRepository);
const bookingsDao = new BookingsMongoDao();
const bookingsRepository = new BookingsRepository(bookingsDao);
const bookingsService = new BookingsService(bookingsRepository, servicesRepository);

export { servicesRepository, servicesService, bookingsRepository, bookingsService };