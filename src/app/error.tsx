"use client";
import { useEffect } from "react";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    // console.error(error);
  }, [error]);

  return (
    <div className="h-[100dvh] w-[100dvw] bg-white absolute top-0 left-0 ">
      <div className="h-full w-full flex justify-center items-center relative ">
        <ImageExtended alt="error" fill={true} className="object-cover object top-0 z-10 " src="/images/error.jpg" />
        <div className=" w-[100%] mx-auto lg:max-w-lg absolute top-1/2 left-1/2 -translate-x-1/2 p-1 lg:p-8 z-30 drop-shadow-lg -translate-y-1/2 text-white">
          <h1 className="text-center  text-3xl md:text-4xl lg:text-5xl">There's nothing here</h1>
          <p className="text-center text-xs sm:text-sm lg:text-base mt-6">Whatever you are looking for doesn't curently exist at this address. Unless you were looking for this error page, in which case: Congrats! you totally found it. </p>
          <div className="button-group flex justify-around w-full mt-6 ">
            <Link href={"/"}>
            <Button className="bg-white border text-black rounded-full hover:bg-white">
              Go to homepage
            </Button>
            </Link>
          </div>
        </div>
        <div className="h-1/3 w-1/3 absolute blur-3xl bg-black/40 top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        </div>
      </div>
    </div>
  );
}

