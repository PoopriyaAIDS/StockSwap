import z from "zod";
export const registerSchema = z.object({
    businessName: z.string().min(3, "Business name must contain at least 3 characters"),
    ownerName: z.string().min(3, "Owner name must contain at least 3 characters"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
    confirmPassword: z.string(),
    address: z.string().min(5, "Enter a valid business address")

});
