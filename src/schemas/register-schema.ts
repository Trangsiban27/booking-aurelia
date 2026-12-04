import * as yup from "yup";

export const passwordRules = {
  minLength: 8,
  uppercase: /[A-Z]/,
  number: /[0-9]/,
  specialCharacter: /[\p{P}\p{S}]/u,
};

export const registerSchema = yup
  .object({
    fullName: yup
      .string()
      .trim()
      .required("Please enter your full name.")
      .max(60, "Full name must be at most 60 characters."),
    email: yup
      .string()
      .trim()
      .required("Please enter your email address.")
      .email("Enter an email in the format name@example.com.")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
        message: "Enter an email in the format name@example.com.",
        excludeEmptyString: true,
      }),
    phone: yup
      .string()
      .trim()
      .required("Please enter your phone number.")
      .matches(/^\+?[0-9][0-9 .-]{7,18}$/, {
        message: "Enter a valid phone number.",
        excludeEmptyString: true,
      }),
    password: yup
      .string()
      .required("Please enter a password.")
      .test(
        "min-password-length",
        "Password must be at least 8 characters long.",
        (value) => !value || value.length >= passwordRules.minLength
      )
      .test(
        "password-uppercase",
        "Password must include an uppercase letter.",
        (value) => !value || passwordRules.uppercase.test(value)
      )
      .test(
        "password-number",
        "Password must include a number.",
        (value) => !value || passwordRules.number.test(value)
      )
      .test(
        "password-special-character",
        "Password must include a special character.",
        (value) => !value || passwordRules.specialCharacter.test(value)
      ),
    agreedTerms: yup
      .boolean()
      .oneOf([true], "Please accept the Terms & Privacy Policy to continue.")
      .required("Please accept the Terms & Privacy Policy to continue."),
  })
  .required();

export type RegisterFormValues = yup.InferType<typeof registerSchema>;
