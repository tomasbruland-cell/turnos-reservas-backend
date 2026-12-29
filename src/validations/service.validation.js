import { z } from "zod";

const serviceSchema = z
  .object({
    name: z.string().trim().min(1, "El nombre es obligatorio"),
    description: z.string().trim().min(1, "La descripción es obligatoria"),
    duration: z.number().min(1, "La duración mínima es 1 minuto"),
    price: z.number().min(0, "El precio no puede ser negativo"),
    category: z.string().trim().min(1, "La categoría es obligatoria"),
    available: z.boolean(),
  })
  .strict();

export const createServiceSchema = serviceSchema.extend({
  available: z.boolean().default(true),
});

export const updateServiceSchema = serviceSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Enviá al menos un campo para modificar",
  });