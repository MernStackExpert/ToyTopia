import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { Link } from "react-router";

const slides = [
  {
    img: "https://img.luxtimes.lu/public/luxembourg/csssp0-for-a-bit-more-magic-than-online-shopping-photo-shutterstock/alternates/BASE_SIXTEEN_NINE/For%20a%20bit%20more%20magic%20than%20online%20shopping%20Photo%20shutterstock",
    title: "Discover the Joy of Toys",
    subtitle: "Unlock imagination with our premium collection"
  },
  {
    img: "https://imageproxy.wolt.com/assets/673208209eaa2e574dd74ffc",
    title: "Fast Delivery at Your Doorstep",
    subtitle: "Happiness delivered within hours, not days"
  },
  {
    img: "https://cdn.firstcry.com/education/2022/11/06094158/Toy-Names-For-Kids.jpg",
    title: "Explore Our Amazing Collection",
    subtitle: "Find the perfect gift for your little ones"
  }
];

const Slider = () => {
  return (
    <div className="w-full relative group">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        navigation={true}
        pagination={{ 
            clickable: true,
            dynamicBullets: true 
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        className="w-full h-[600px] rounded-2xl overflow-hidden [&_.swiper-button-next]:text-white [&_.swiper-button-prev]:text-white [&_.swiper-pagination-bullet]:bg-white [&_.swiper-pagination-bullet-active]:bg-indigo-500"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative w-full h-full">
            <div className="absolute inset-0">
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 space-y-6">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg transform translate-y-0 transition-all duration-700 ease-out">
                {slide.title}
              </h2>
              <p className="text-gray-200 text-lg md:text-xl max-w-2xl drop-shadow-md">
                {slide.subtitle}
              </p>
              <Link to="/alltoys" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 ring-2 ring-indigo-500/50">
                Shop Now
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;