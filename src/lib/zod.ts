// // src/lib/validations/auth.ts
// import { z } from "zod";

// export const phoneSchema = z.object({
//   phone: z
//     .string()
//     .min(10, "Mobile number must be 10 digits")
//     .max(10, "Mobile number must be 10 digits")
//     .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number"),
// });

// export const otpSchema = z.object({
//   phone: z.string(),
//   otp: z
//     .string()
//     .min(4, "OTP must be at least 4 digits")
//     .max(6, "OTP cannot be more than 6 digits")
//     .regex(/^[0-9]+$/, "OTP must contain only numbers"),
// });

// export type PhoneFormInput = z.infer<typeof phoneSchema>;
// export type OtpFormInput = z.infer<typeof otpSchema>;


// // sign-up
// export const signupSchema = z.object({
//   fullName: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Please enter a valid email"),
//   phone: z
//     .string()
//     .min(10, "Mobile number must be 10 digits")
//     .max(10, "Mobile number must be 10 digits")
//     .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number"),
//   city: z.string().min(1, "Please enter your city"),
//   // Updated fields to match your form:
//   educationLevel: z.string().min(1, "Education level is required"), // ✅
//   targatedYear: z.string().min(1, "Year is required"), // ✅
//   streamInterested: z.string().min(1, "Stream is required"), // ✅
//   courseInterested: z.string().min(1, "Course is required"), // ✅
//   counseling: z.boolean().default(false),
//   onlineDegree: z.boolean().default(false),
//   studyAbroad: z.boolean().default(false),
//   certification: z.boolean().default(false),
//   terms: z.boolean().refine((val) => val === true, {
//     message: "You must accept the terms and conditions",
//   }),
// });


// export type SignupFormData = z.infer<typeof signupSchema>;

// // Form schemas with improved validation

// export const formSchema = z.object({
//   fullName: z.string().min(2, "Full name must be at least 2 characters"),
//   email: z.string().email("Please enter a valid email"),
//   city: z.string().min(2, "City name must be at least 2 characters"),
//   educationLevel: z.string().min(1, "Education level is required"),
//   targatedYear: z.string().min(1, "Year is required"),
//   streamInterested: z.string().min(1, "Stream is required"),
//   courseInterested: z.string().min(1, "Course is required"),
//   // counseling: z.boolean().default(false),
//   // onlineDegree: z.boolean().default(false),
//   // studyAbroad: z.boolean().default(false),
//   // certification: z.boolean().default(false),
//   verified: z.boolean().default(false),
//   terms: z.boolean().refine((val) => val === true, {
//     message: "You must accept the terms and conditions",
//   }),
// });

// export type LeadFormData  = z.infer<typeof formSchema>;

// export const updateEmailSchema = z.object({
//   id: z.number(),
//   email: z.string().email({
//     message: "email is required",
//   }),
// });

// export const FormSchemaInputOtp = z.object({
//   pin: z.string().length(6, {
//     message: "Your one-time password must be 6 characters.",
//   }),
// });

// export const Step3Schema = z.object({
//   hasGraduation: z.boolean().default(false),
//   graduationCollege: z.string().optional(),
//   course: z.string().optional(),
//   graduationPercentage: z.number().optional(),
//   tenthBoard: z.string().nonempty("Please select your 10th board."),
//   tenthYear: z.date({
//     required_error: "Please select the 10th passing year.",
//   }),
//   tenthPercentage: z.number().min(0).max(100, "Invalid percentage."),
//   tenthSchool: z.string().min(1, "Please enter your 10th school name."),
//   twelfthBoard: z.string().nonempty("Please select your 12th board."),
//   twelfthYear: z.date({
//     required_error: "Please select the 12th passing year.",
//   }),
//   twelfthPercentage: z.number().min(0).max(100, "Invalid percentage."),
//   twelfthSchool: z.string().min(1, "Please enter your 12th school name."),
//   twelfthSpecialization: z.string().min(1, "Please enter your 12th specialization."),
// })
// .superRefine((data, ctx) => {
//   // Validate graduation fields only if hasGraduation is true
//   if (data.hasGraduation) {
//     if (!data.graduationCollege || data.graduationCollege.length === 0) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         message: "Please enter your graduation college/institute.",
//         path: ["graduationCollege"],
//       });
//     }
    
//     if (!data.course || data.course.length === 0) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         message: "Please enter your course.",
//         path: ["course"],
//       });
//     }
    
//     if (typeof data.graduationPercentage !== 'number' || 
//         data.graduationPercentage < 0 || 
//         data.graduationPercentage > 100) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         message: "Invalid percentage.",
//         path: ["graduationPercentage"],
//       });
//     }
//   }

//   // Validate 10th and 12th year difference
//   const { tenthYear, twelfthYear } = data;
//   const differenceInMonths =
//     (twelfthYear.getFullYear() - tenthYear.getFullYear()) * 12 +
//     (twelfthYear.getMonth() - tenthYear.getMonth());
    
//   if (differenceInMonths < 12) {
//     ctx.addIssue({
//       code: z.ZodIssueCode.custom,
//       message: "There should be a minimum of 1-year difference between 10th and 12th passing years.",
//       path: ["twelfthYear"],
//     });
//   }
// });

// export type Step3FormValues = z.infer<typeof Step3Schema>;



