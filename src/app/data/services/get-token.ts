"use server"
import { cookies } from "next/headers";

export async function getAuthToken() {
  const authToken = cookies().get("auth_token")?.value;
  return authToken;
}

export async function getOtpSession() {
  const otpSession = cookies().get("OS")?.value;
  return {
    otpSession,
  };
}

export async function getResendOtpSession() {
  const resendOtpSession = cookies().get("ROS")?.value;
  return {
    resendOtpSession,
  };
}