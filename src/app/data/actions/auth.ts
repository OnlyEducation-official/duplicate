"use server";

import { checkAuth } from "@/lib/auth";
import { User } from "@/types/auth";
import { cookies } from "next/headers";
import {
  // checkDirectusUser,
  // isDirectusOnline,
  // loginDirectusUser,
  // registerDirectusUser,
} from "./directus-auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface AuthResponse {
  success: boolean;
  message?: string;
  jwt?: string;
  user?: User;
  missingFields?: string[];
  isNewUser?: boolean;
}

// Helper function to handle API responses
// async function handleResponse(response: Response): Promise<AuthResponse> {
//   if (!response.ok) {
//     const error = await response.json();
//     console.log("error:", error)
//     throw new Error(error.message || "Something went wrong");
//   }
//   return response.json();
// }

async function handleResponse<T = any>(response: Response): Promise<T> {
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  if (!response.ok) {
    const errorBody = isJson ? await response.json() : await response.text();

    console.log("error:", errorBody);

    if (isJson && errorBody?.error?.message) {
      throw new Error(errorBody.error.message);
    }

    if (isJson && errorBody?.message) {
      throw new Error(errorBody.message);
    }

    throw new Error(
      typeof errorBody === "string" ? errorBody : "Something went wrong"
    );
  }

  return isJson ? await response.json() : ((await response.text()) as T);
}

// Helper function to store JWT token in cookies
export async function storeAuthToken(token: string, key: string) {
  cookies().set(key, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });
}
/**
 * Initiates the registration/login process by sending OTP
 */
export async function initiateAuth(
  phone: string,
  email: string,
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_URL}/api/auth/otp/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone, email }),
    });

    const data = await handleResponse(response);


    return {
      success: true,
      message: data.message,
      isNewUser: data.isNewUser,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}
/**
 * Initiates the registration/login process by sending OTP
 */
export async function initiateLogin(phone: string): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_URL}/api/auth/otp/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone }),
    });

    const data = await handleResponse(response);

    return {
      success: true,
      message: data.message,
      isNewUser: data.isNewUser,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}

/**
 * Verifies OTP and completes the authentication process
 */
export async function verifyOTP(
  phone: string,
  otp: string,
  type: string
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_URL}/api/auth/otp/verify-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone, otp }),
    });

    const data = await handleResponse(response);

    if (data.jwt) {
      storeAuthToken(data.jwt, "auth_token");
    }

    if (type === 'register') {

      const userId = data?.user?.id
      const userDetailResponse = await fetch(`${API_URL}/api/user-details`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${data.jwt}`
        },
        body: JSON.stringify({
          data: {
            users_permissions_user: userId
          }
        }),
      })
      await handleResponse(userDetailResponse);

    }

    // const directusOnline = await isDirectusOnline();

    // if (!directusOnline) {
    //   return {
    //     success: true,
    //     user: data.user || undefined,
    //     missingFields: data.missingFields || [],
    //   };
    // }

    // if (data.user && data.user.email) {
    //   // console.log("user data before register", data);
    //   let directusUser = await checkDirectusUser(data.user.email);
    //   // console.log("director user exists", directusUser);
    //   if (!directusUser) {
    //     // console.log("directus user not extst continue to register");
    //     directusUser = await registerDirectusUser(data.user);
    //   }
    //   if (!directusUser) {
    //     throw new Error("Failed to register user in Directus.");
    //   }
    //   const directusJWT = await loginDirectusUser(
    //     data.user.email,
    //     process.env.USER_DEFAULT_PASSWORD || "some_secure_password"
    //   );

    //   if (directusJWT) {
    //     await storeAuthToken(directusJWT, "d_auth_token");
    //   } else {
    //     throw new Error("Failed to obtain Directus authentication token.");
    //   }
    // }

    return {
      success: true,
      user: data.user,
      missingFields: data.missingFields,
      jwt: data.jwt
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}

/**
 * Verifies OTP and completes the authentication process via Oauth Provider
 */
export async function verifyOTPViaProvider(
  phone: string,
  otp: string,
  email: string
): Promise<AuthResponse> {
  try {
    const response = await fetch(
      `${API_URL}/api/auth/otp/verify-otp-via-provider`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone, otp, email }),
      }
    );

    const data = await handleResponse(response);

    if (data.jwt) {
      storeAuthToken(data.jwt, "auth_token");
    }

    // const directusOnline = await isDirectusOnline();

    // if (!directusOnline) {
    //   return {
    //     success: true,
    //     user: data.user || undefined,
    //     missingFields: data.missingFields || [],
    //   };
    // }

    // if (data.user && data.user.email) {
    //   let directusUser = await checkDirectusUser(data.user.email);

    //   if (!directusUser) {
    //     directusUser = await registerDirectusUser(data.user);
    //   }

    //   if (!directusUser) {
    //     throw new Error("Failed to register user in Directus.");
    //   }

    //   const directusJWT = await loginDirectusUser(
    //     data.user.email,
    //     process.env.USER_DEFAULT_PASSWORD || "some_secure_password"
    //   );

    //   if (directusJWT) {
    //     await storeAuthToken(directusJWT, "d_auth_token");
    //   } else {
    //     throw new Error("Failed to obtain Directus authentication token.");
    //   }
    // }

    return {
      success: true,
      user: data.user,
      missingFields: data.missingFields,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}

/**
 * Initiates the registration/login process by sending OTP
 */
export async function initiateLoginViaProvider(
  phone: string,
  email: string
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_URL}/api/auth/otp/login-via-provider`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone, email }),
    });

    const data = await handleResponse(response);

    return {
      success: true,
      message: data.message,
      isNewUser: data.isNewUser,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}

/**
 * Updates user profile with missing information
 */
export async function updateUserProfile(data: {
  courseInterested?: string;
  studyingIn?: string;
  city?: string;
  [key: string]: any;
}): Promise<AuthResponse> {

  try {
    const cookieStore = cookies();
    const authToken = cookieStore.get("auth_token");

    if (!data.jwt) {
      throw new Error("Not authenticated");
    }

    const response = await fetch(`${API_URL}/api/auth/otp/update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken?.value}`,
      },
      body: JSON.stringify(data),
    });

    const responseData = await handleResponse(response);

    return {
      success: true,
      user: responseData.user,
      missingFields: responseData.missingFields,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}

/**
 * Logs out the user by removing the auth token
 */

export async function logout() {
  cookies().set("auth_token", "", { expires: new Date(0), path: "/" });
}

export async function getAuthStatus() {
  try {
    const { authenticated, user } = await checkAuth();
    return { authenticated, user };
  } catch (error) {
    console.error("Auth check error:", error);
    return { authenticated: false, user: null };
  }
}
