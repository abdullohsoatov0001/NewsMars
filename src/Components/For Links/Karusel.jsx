import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const images = [
  {
    url: "https://avatars.mds.yandex.net/get-altay/998620/2a00000185bedb0cfe606686bf9d0f3c6bac/XXXL",
    title: "Chiroyli manzara 1",
  },
  {
    url: "https://starwalk.space/gallery/images/mars-red-planet/1920x1080.jpg",
    title: "Chiroyli manzara 2",
  },
  {
    url: "https://avatars.mds.yandex.net/get-altay/927916/2a00000185bedb2a15156f16141730efa685/XXL_height",
    title: "Chiroyli manzara 3",
  },
];

const ImageCarousel = () => {
  return (
    <section className="w-full h-[500px]">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-full"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={image.url}
                alt={image.title}
                className="absolute top-0 left-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
              <h2 className="relative z-10 text-white text-4xl md:text-5xl font-bold text-center">
                {image.title}
              </h2>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ImageCarousel;
