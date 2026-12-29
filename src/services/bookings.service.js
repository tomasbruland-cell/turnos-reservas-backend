function notFound(message) {
  const error = new Error(message);
  error.code = "NOT_FOUND";
  return error;
}

export default class BookingsService {
  constructor(bookingsRepository, servicesRepository) {
    this.bookingsRepository = bookingsRepository;
    this.servicesRepository = servicesRepository;
  }

  getBookings() {
    return this.bookingsRepository.getAll();
  }

  async getBookingById(id) {
    const booking = await this.bookingsRepository.getById(id);
    if (!booking) throw notFound("Reserva no encontrada");
    return booking;
  }

  createBooking(data) {
    return this.bookingsRepository.create(data);
  }

  async addServiceToBooking(bookingId, serviceId, quantity = 1) {
    const booking = await this.getBookingById(bookingId);

    const service = await this.servicesRepository.getById(serviceId);
    if (!service) throw notFound("Servicio no encontrado");

    const services = booking.services
      .filter((item) => item.service)
      .map((item) => ({
        service: item.service._id,
        quantity: item.quantity,
      }));

    const existing = services.find(
      (item) => String(item.service) === String(service._id),
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      services.push({ service: service._id, quantity });
    }

    await this.bookingsRepository.update(bookingId, { services });
    return this.getBookingById(bookingId);
  }

  async deleteBooking(id) {
    const booking = await this.bookingsRepository.delete(id);
    if (!booking) throw notFound("Reserva no encontrada");
    return booking;
  }
}