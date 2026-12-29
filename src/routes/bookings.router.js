import { Router } from "express";
import {
  getBookings,
  getBookingById,
  createBooking,
  addServiceToBooking,
  deleteBooking,
} from "../controllers/bookings.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createBookingSchema,
  addServiceSchema,
} from "../validations/booking.validation.js";

const router = Router();

router.get("/", getBookings);
router.get("/:id", getBookingById);
router.post("/", validate(createBookingSchema), createBooking);
router.post("/:id/services/:serviceId", validate(addServiceSchema), addServiceToBooking);
router.delete("/:id", deleteBooking);

export default router;