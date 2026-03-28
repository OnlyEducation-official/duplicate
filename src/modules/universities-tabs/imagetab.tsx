"use client";
import React, { useState } from "react";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import Modal from "react-modal";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageTabProps {
  gallery: {
    data?: {
      url: string;
    }[];
  };
}

const ImageTab: React.FC<ImageTabProps> = ({ gallery }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => {
    setCurrentIndex(null);
    setIsOpen(false);
  };

  const goToNext = () => {
    if (currentIndex !== null && gallery.data) {
      setCurrentIndex((currentIndex + 1) % gallery.data.length);
    }
  };

  const goToPrevious = () => {
    if (currentIndex !== null && gallery.data) {
      setCurrentIndex(
        (currentIndex - 1 + gallery.data.length) % gallery.data.length
      );
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-3 sm:p-6">
        {gallery.data?.map((image, index) => (
          <div
            key={index}
            onClick={() => openModal(index)}
            className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out"
          >
            <ImageExtended
              src={image.url}
              alt={`Image ${index}`}
              width={400}
              height={300}
              className="rounded-lg object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Modal for Lightbox Effect */}
      <Modal
        isOpen={isOpen}
        onRequestClose={closeModal}
        contentLabel="Image Lightbox"
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-85"
        overlayClassName="fixed inset-0"
        ariaHideApp={false}
      >
        {currentIndex !== null && gallery.data && (
          <>
            {/* Mobile Layout */}
            <div className="sm:hidden flex flex-col h-full w-full">
              {/* Top Close Button */}
              <div className="p-4 flex justify-end mt-14">
                <button
                  onClick={closeModal}
                  className="bg-white/80 rounded-full p-2"
                  aria-label="Close"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Image Container */}
              <div className="flex-1 flex -mt-4 items-center justify-center px-4">
                <ImageExtended
                  src={gallery.data[currentIndex].url}
                  alt={`Image ${currentIndex}`}
                  width={800}
                  height={600}
                  className="rounded-lg object-contain max-w-full max-h-[70vh]"
                />
              </div>

              {/* Bottom Navigation */}
              <div className="p-4 bg-black/50">
                <div className="flex justify-between items-center">
                  <button
                    onClick={goToPrevious}
                    className="bg-white/80 rounded-full py-2 px-4"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span className="text-white">
                    {currentIndex + 1} / {gallery.data.length}
                  </span>
                  <button
                    onClick={goToNext}
                    className="bg-white/80 rounded-full py-2 px-4"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden sm:block relative max-w-3xl max-h-screen">
              <button
                onClick={closeModal}
                className="absolute top-2 right-2 bg-white rounded-full p-2 z-50"
              >
                <X size={20} />
              </button>
              <ImageExtended
                src={gallery.data[currentIndex].url}
                alt={`Image ${currentIndex}`}
                width={800}
                height={600}
                className="rounded-lg object-contain max-w-full max-h-[80vh]"
              />
              <div className="absolute bottom-4 flex justify-between w-full px-4">
                <button
                  onClick={goToPrevious}
                  className="bg-white/80 rounded-full py-1 px-3 shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <ChevronLeft size={20} />
                  Previous
                </button>
                <button
                  onClick={goToNext}
                  className="bg-white/80 rounded-full py-1 px-3 shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  Next
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </Modal>
    </>
  );
};

export default ImageTab;
