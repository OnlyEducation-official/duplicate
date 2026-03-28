import { User } from "@/types/auth";
// import axios from "axios";
import { cookies } from "next/headers";
interface AuthResponse {
  success: boolean;
  message?: string;
  jwt?: string;
  user?: any; //TODO: Set directus user type
  missingFields?: string[];
  isNewUser?: boolean;
}
interface CreateUserParams {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  phone?: string; 
  role?: string; // Optional role ID
}

const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
const DIRECTUS_ADMIN_TOKEN = process.env.DIRECTUS_ADMIN_TOKEN;
const DEFAULT_PASSWORD = process.env.USER_DEFAULT_PASSWORD;

/**
 * Initiates the registration/login process by sending OTP
 */
// export async function checkDirectusUser(email: string) {
//   try {
//     const response = await axios.get(`${DIRECTUS_URL}/users`, {
//       headers: { Authorization: `Bearer ${DIRECTUS_ADMIN_TOKEN}` },
//       params: { filter: { email } },
//     });
//     return response.data.data.length > 0 ? response.data.data[0] : null;
//   } catch (error) {
//     console.error("Directus user check failed", error);
//     return null;
//   }
// }


// export async function isDirectusOnline() {
//   try {
//     await axios.get(`${DIRECTUS_URL}/server/ping`);
//     return true;
//   } catch (error) {
//     console.error("Directus server is offline", error);
//     return false;
//   }
// }

// export async function registerDirectusUser(user: User) {
//   try {
//     const response = await axios.post(
//       `${DIRECTUS_URL}/users`,
//       {
//         email: user.email,
//         name: user.username,
//         phone: user.phone,
//         password: DEFAULT_PASSWORD,
//         role: process.env.DIRECTUS_CUSTOMER_ROLE_ID,
//       },
//       { headers: { Authorization: `Bearer ${DIRECTUS_ADMIN_TOKEN}` } }
//     );
//     return response.data.data;
//   } catch (error) {
//     console.error("Directus registration failed", error);
//     return null;
//   }
// }


// export async function loginDirectusUser(email: string, password: string) {
//   try {
//     const response = await axios.post(`${DIRECTUS_URL}/auth/login`, {
//       email,
//       password,
//     });
//     return response.data.data.access_token;
//   } catch (error) {
//     console.error("Directus login failed", error);
//     return null;
//   }
// }
