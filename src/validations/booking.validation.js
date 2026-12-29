import { z } from "zod";

export const createBookingSchema = z
  .object({
    clientName: z.string().trim().min(1, "El nombre es obligatorio"),
    clientEmail: z.email("El email no es válido"),
    date: z.iso.date("La fecha debe ser AAAA-MM-DD"),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "La hora debe ser HH:MM"),
  })
  .strict();

export const addServiceSchema = z
  .object({
    quantity: z.number().int().min(1, "La cantidad mínima es 1").default(1),
  })
  .strict();