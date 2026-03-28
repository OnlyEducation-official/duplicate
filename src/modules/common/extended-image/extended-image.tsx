import { FC } from "react";
import Image from "next/image";
import { blurHashToDataURL } from "@/utils/blurhash-to-base64";
import { IImageExtended } from "@/types/types";

export const ImageExtended: FC<IImageExtended> = ({
  src,
  blurDataURL,
  alt = "Image", // Provide a default value for alt
  ...props
}) => {
  let newBlurUrl = null;

  if (blurDataURL) {
    newBlurUrl = blurHashToDataURL(blurDataURL) || null;
  }

  const baseUrl = process.env.API_URL || "https://admin.onlyeducation.co.in";

  // Check if src is null or undefined
  if (!src) {
    // Return a placeholder image when src is null or undefined
    return (
      <div
        style={{
        
          backgroundColor: "#f0f0f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Placeholder
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      src={src}
      blurDataURL={newBlurUrl ? newBlurUrl : ""}
      placeholder={newBlurUrl ? "blur" : "empty"}
      {...props}
    />
  );
};