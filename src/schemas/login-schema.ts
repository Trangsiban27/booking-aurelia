import * as yup from "yup";
import { emailSchema, passwordSchema } from "./register-schema";

export const loginSchema = yup.object({
  email: emailSchema,
  password: passwordSchema,
  rememberMe: yup.boolean().defined(),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;
