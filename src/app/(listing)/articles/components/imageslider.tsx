"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const adImages = [
  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Whats_App_Image_2024_11_29_at_3_01_46_PM_2_df81849eba.jpeg",
  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Whats_App_Image_2024_11_29_at_3_01_46_PM_ac7ca74cab.jpeg",
  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Whats_App_Image_2024_11_29_at_3_01_46_PM_1_7a5f1d3ea2.jpeg",
  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Whats_App_Image_2024_11_29_at_3_01_46_PM_3_f223baccd1.jpeg",
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % adImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" relative h-[32vh]">
      <div className="absolute inset-0">
        <Image
          src={adImages[currentIndex]}
          alt="Advertisement"
          fill
          className="object-contain rounded-lg transition-opacity duration-500"
          priority
        />
      </div>
    </div>
  );
};

export default ImageSlider;
