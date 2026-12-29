import { bookingsService } from "../config/dependencies.js";

function handleError(error, res) {
  if (error.code === "NOT_FOUND") {
    return res.status(404).json({ status: "error", message: error.message });
  }
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ status: "error", message: error.message });
  }
  console.error(error);
  return res.status(500).json({ status: "error", message: "Error interno" });
}

export const getBookings = async (req, res) => {
  try {
    const bookings = await bookingsService.getBookings();
    res.status(200).json({ status: "success", payload: bookings });
  } catch (error) {
    handleError(error, res);
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await bookingsService.getBookingById(req.params.id);
    res.status(200).json({ status: "success", payload: booking });
  } catch (error) {
    handleError(error, res);
  }
};

export const createBooking = async (req, res) => {
  try {
    const booking = await bookingsService.createBooking(req.body);
    res.status(201).json({ status: "success", payload: booking });
  } catch (error) {
    handleError(error, res);
  }
};

export const addServiceToBooking = async (req, res) => {
  try {
    const booking = await bookingsService.addServiceToBooking(
      req.params.id,
      req.params.serviceId,
      req.body.quantity,
    );
    res.status(200).json({ status: "success", payload: booking });
  } catch (error) {
    handleError(error, res);
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await bookingsService.deleteBooking(req.params.id);
    res.status(200).json({ status: "success", payload: booking });
  } catch (error) {
    handleError(error, res);
  }
};