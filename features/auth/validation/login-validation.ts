import { z } from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[1-9]\d{1,14}$/; // Basic international phone regex

export const loginSchema = z.object({
  identifier: z.string().min(1, "Email or phone number is required").refine((val) => {
    return emailRegex.test(val) || phoneRegex.test(val);
  }, {
    message: "Please enter a valid email or phone number",
  }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
