"use client";

import Image from "next/image";
import { useState } from "react";

// Images directly in /public
const initialImages = ["/left.jpg", "/center.jpg", "/right.jpg"];

export default function ImageCarousel() {
  const [images, setImages] = useState(initialImages);

  const handleClick = (index: number) => {
    if (index === 0) {
      // Clicked left → rotate right
      setImages((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
    } else if (index === 2) {
      // Clicked right → rotate left
      setImages((prev) => {
        const last = prev[prev.length - 1];
        return [last, ...prev.slice(0, prev.length - 1)];
      });
    }
    // If you click the center, do nothing
  };

  return (
    <div className="w-full flex justify-center">
      <div className="relative flex items-center justify-center w-full max-w-5xl h-[150px] md:h-[300px] overflow-hidden">
        <div className="flex w-full justify-center items-center space-x-2 transition-all duration-500 ease-in-out">
          {images.map((src, idx) => {
            // style positions
            let scale = "scale-75";
            let zIndex = "z-0";
            let opacity = "opacity-50";
            let translate = "translate-x-0";

            if (idx === 1) {
              // center
              scale = "scale-100";
              zIndex = "z-10";
              opacity = "opacity-100";
            } else if (idx === 0) {
              // left
              translate = "-translate-x-16";
            } else if (idx === 2) {
              // right
              translate = "translate-x-16";
            } else {
              // hide others (if you expand later)
              opacity = "opacity-0 pointer-events-none";
            }

            return (
              <div
                key={src}
                onClick={() => handleClick(idx)}
                className={`transition-all duration-500 ease-in-out cursor-pointer ${scale} ${translate} ${opacity} ${zIndex}`}
              >
                <Image
                  src={src}
                  alt={`Image ${idx + 1}`}
                  width={430}
                  height={268}
                  className="rounded-lg shadow-lg object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
