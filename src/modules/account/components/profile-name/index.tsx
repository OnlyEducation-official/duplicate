"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import AccountInfo from "../account-info";
import { UserType } from "@/types/types";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { StrapiErrors } from "@/modules/custom/StrapiErrors";
import { updateUserDetailsAction } from "@/app/data/actions/update-user-actions";

const INITIAL_STATE = {
  zodErrors: null,
  strapiErrors: null,
  data: null,
  message: null,
};

export interface INameInput {
  id: number;
  fullname: string;
}

type MyInformationProps = {
  user: UserType;
};

const ProfileName = ({ user }: MyInformationProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [strapiError, setStrapiError] = useState<string | null>(null);
  const [currentName, setCurrentName] = useState(() => user.data?.fullName || "");

  const clearState = () => { };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<INameInput>({
    defaultValues: {
      id: user.data?.id,
      fullname: user.data?.fullName,
    },
  });

  const id = user.data?.id;

  const onSubmit: SubmitHandler<INameInput> = async (data) => {
    setIsLoading(true);
    setStrapiError(null);

    const res = await updateUserDetailsAction(id, data);

    setIsLoading(false);

    if (!res?.data) {
      setStrapiError(res?.message || "Something went wrong");
      return;
    }

    const updatedName = res.data.fullName;

    reset({
      id,
      fullname: updatedName,
    });

    setCurrentName(updatedName);

    toast.success("Name updated successfully");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full rounded-lg border bg-card text-card-foreground shadow-sm mb-6 sm:px-6 p-4"
    >
      <AccountInfo
        disable={false}
        isLoading={isLoading}
        label="Name"
        currentInfo={currentName || "couldn't fetch data please try later"}
        isSuccess={false}
        isError={!!strapiError}
        clearState={clearState}
      >
        <div className="grid grid-cols-2 gap-x-4">
          <div>
            <Label htmlFor="firstName">
              Full Name <span className="text-red-500">*</span>
            </Label>

            <Input
              id="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="John"
              {...register("fullname", {
                required: "Full name is required",
                minLength: {
                  value: 2,
                  message: "Full name must be at least 2 characters",
                },
                pattern: {
                  value: /^[A-Za-z\s]+$/,
                  message: "Full name can only contain letters",
                },
              })}
              className={errors.fullname ? "border-red-500" : ""}
            />

            {errors.fullname && (
              <p className="text-red-500 text-xs font-medium">
                {errors.fullname.message}
              </p>
            )}
          </div>
        </div>

        <StrapiErrors error={strapiError} />
      </AccountInfo>
    </form>
  );
};

export default ProfileName;