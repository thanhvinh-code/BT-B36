import React from "react";
import { Carousel } from "antd";

const CarouselMovie = () => {
  return (
    <div className="rounded-2xl overflow-hidden shadow-lg mt-4">
      <Carousel arrows autoplay>
        {[
          "https://images.unsplash.com/photo-1517602302552-471fe67acf66?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1524984690214-cd86f3be15b1?q=80&w=1600&auto=format&fit=crop",
        ].map((src, idx) => (
          <div key={idx} className="relative">
            <img className="w-full aspect-[21/9] object-cover" src={src} alt="banner" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default CarouselMovie;
