import React from 'react';

const Slider = () => {
  return (
    <div 
        className="carousel w-full mt-10 rounded-lg shadow-lg" 
        data-aos="fade-in"
        data-aos-duration="1000"
    >
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://img.luxtimes.lu/public/luxembourg/csssp0-for-a-bit-more-magic-than-online-shopping-photo-shutterstock/alternates/BASE_SIXTEEN_NINE/For%20a%20bit%20more%20magic%20than%20online%20shopping%20Photo%20shutterstock"
          className="w-full max-h-[550px] object-cover" 
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide3" className="btn btn-circle">❮</a> 
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://imageproxy.wolt.com/assets/673208209eaa2e574dd74ffc"
          className="w-full max-h-[550px] object-cover" 
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://cdn.firstcry.com/education/2022/11/06094158/Toy-Names-For-Kids.jpg"
          className="w-full max-h-[550px] object-cover" 
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a> 
        </div>
      </div>
    </div>
  );
};

export default Slider;