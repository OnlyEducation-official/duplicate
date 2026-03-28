"use client";

import React, { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  Loader2,
  ArrowRight,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { initiateLogin, verifyOTP } from "@/app/data/actions/auth";
import { useRouter } from "next/navigation";
import { getAuthToken } from "@/app/data/services/get-token";
import Image from "next/image";
import { OtpFormInput, PhoneFormInput } from "@/lib/all";

export default function AutoAuthPopup() {
  const [open, setOpen] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [popupAttempts, setPopupAttempts] = useState(0);
  const [agreedToUpdates, setAgreedToUpdates] = useState(false);
  const router = useRouter();

  const {
    register: registerPhone,
    handleSubmit: handlePhoneSubmit,
    formState: { errors: phoneErrors },
  } = useForm<PhoneFormInput>();

  const {
    register: registerOtp,
    handleSubmit: handleOtpSubmit,
    formState: { errors: otpErrors },
    reset: resetOtpForm,
  } = useForm<OtpFormInput>();

  useEffect(() => {
    const checkAuthAndShowPopup = async () => {
      try {
        const token = await getAuthToken();

        if (!token && popupAttempts < 3) {
          const delays = [30000, 120000, 300000];
          const delay = delays[popupAttempts];

          const timeoutId = setTimeout(() => {
            setOpen(true);
            setPopupAttempts((prev) => prev + 1);
          }, delay);

          return () => clearTimeout(timeoutId);
        }
      } catch (error) {
        console.error("Error checking auth token:", error);
      }
    };

    checkAuthAndShowPopup();
  }, [popupAttempts]);

  const onPhoneSubmit: SubmitHandler<PhoneFormInput> = async (data) => {
    try {
      setIsLoading(true);
      const result = await initiateLogin(data.phone);

      if (!result.success) {
        toast.error(result.message || "Failed to send OTP");
        return;
      }

      setPhoneNumber(data.phone);
      setOtpSent(true);
      resetOtpForm();
      toast.success("OTP sent successfully");
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error("Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const onOtpSubmit: SubmitHandler<OtpFormInput> = async (data) => {
    try {
      setIsLoading(true);
      const result = await verifyOTP(phoneNumber, data.otp, "popup");

      if (!result.success) {
        toast.error(result.message || "Verification failed");
        return;
      }

      if (result.missingFields?.length) {
        if (result.user) {
          localStorage.setItem("user", JSON.stringify(result.user));
        }
        setOpen(false);
        router.push("/complete-profile");
        return;
      }

      if (result.user) {
        localStorage.setItem("user", JSON.stringify(result.user));
        setOpen(false);
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      toast.error("Verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen} modal={true}>
      <DialogContent
        className="sm:max-w-md p-0 overflow-hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-500"
        ></button>

        <div className="p-6">
          <div className="relative rounded-full  p-2 flex items-center justify-center h-16 w-16 mx-auto shadow-2xl">
            <Image
              src="https://onlyeducation.in/images/onlyEducation.svg"
              width={40}
              height={40}
              alt=""
            />
          </div>

          <DialogHeader className="mb-6 mt-6">
            <DialogTitle className="text-center font-bold text-xl sm:text-2xl text-dark">
              Unlock Education Resources
            </DialogTitle>
            <p className="text-gray-600 dark:text-gray-300 text-sm max-w-xs mx-auto text-center">
              Verify your phone number to access college info, exam updates, and
              important alerts.
            </p>
          </DialogHeader>

          {!otpSent ? (
            <form
              onSubmit={handlePhoneSubmit(onPhoneSubmit)}
              className="space-y-5"
            >
              <div className="space-y-2">
                <Label className="font-medium flex justify-between">
                  Mobile Number
                  <span className="text-xs text-gray-500 font-normal ml-2">
                    Required for verification
                  </span>
                </Label>
                <div className="flex">
                  <div className="flex items-center justify-center bg-gray-100 px-3 rounded-l-md border border-r-0 border-gray-300">
                    +91
                  </div>
                  <Input
                    type="tel"
                    placeholder="Enter 10-digit number"
                    disabled={isLoading}
                    {...registerPhone("phone", {
                      required: "Mobile number is required",
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: "Please enter a valid 10-digit mobile number",
                      },
                    })}
                    className={`rounded-l-none ${phoneErrors.phone ? "border-red-500" : "border-gray-300"
                      }`}
                  />
                </div>
                {phoneErrors.phone && (
                  <p className="text-xs text-red-500">
                    {phoneErrors.phone.message as string}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-orange-500 hover:bg-orange-400 text-white rounded-md py-6 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit(onOtpSubmit)} className="space-y-5">
              <div className="pb-2">
                <p className="text-sm text-gray-500">
                  Enter OTP sent to {phoneNumber}
                </p>
              </div>
              <div className="space-y-2">
                <Label className="font-medium">Enter OTP</Label>
                <Input
                  type="text"
                  placeholder="Enter OTP"
                  disabled={isLoading}
                  {...registerOtp("otp", {
                    required: "OTP is required",
                    minLength: {
                      value: 4,
                      message: "OTP must be 4 digits",
                    },
                    maxLength: {
                      value: 4,
                      message: "OTP must be 4 digits",
                    },
                    pattern: {
                      value: /^[0-9]+$/,
                      message: "OTP must contain only numbers",
                    },
                  })}
                  className={
                    otpErrors.otp ? "border-red-500" : "border-gray-300"
                  }
                />
                {otpErrors.otp && (
                  <p className="text-xs text-red-500">
                    {otpErrors.otp.message as string}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-orange-500 hover:bg-orange-400 text-white rounded-md py-6 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify OTP
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setOtpSent(false);
                  setPhoneNumber("");
                  resetOtpForm();
                }}
                className="w-full border-gray-300 text-gray-700"
              >
                Change Phone Number
              </Button>
            </form>
          )}
        </div>

        <div className="bg-gray-50 p-4 border-t border-gray-200">
          <div className="flex justify-around mb-6">
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl">⚖️</span>
              <span className="text-xs text-gray-600 font-medium mt-2">
                College Comparison
              </span>
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="text-4xl">
                <img
                  src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/2_373f82d41b.svg"
                  alt=""
                />
              </span>
              <span className="text-xs text-gray-600 font-medium mt-2">
                Shortlist & Apply
              </span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl">
                <img
                  src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/1_1007bd1a12.svg"
                  alt=""
                />
              </span>
              <span className="text-xs text-gray-600 font-medium mt-2">
                24/7 Counselling
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center bg-blue-50 py-2 rounded-md">
            <div className="flex -space-x-2 mr-3">
              <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center text-white text-xs font-bold">
                S
              </div>
              <div className="w-6 h-6 rounded-full bg-blue-400 flex items-center justify-center text-white text-xs font-bold">
                A
              </div>
              <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center text-white text-xs font-bold">
                R
              </div>
            </div>
            <p className="text-sm text-gray-700">
              Trusted by <span className="font-semibold"> Thousands </span> of
              Students
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
