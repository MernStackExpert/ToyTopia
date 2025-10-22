import React from 'react';

const Slider = () => {
  return (
    // --- অ্যানিমেশনটি এই প্রধান div-টিতে যোগ করুন ---
    <div 
        className="carousel w-full mt-10 rounded-lg shadow-lg" // <-- ডিজাইন সুন্দর করার জন্য rounded-lg ও shadow-lg যোগ করা হলো
        data-aos="fade-in"
        data-aos-duration="1000"
    >
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://img.luxtimes.lu/public/luxembourg/csssp0-for-a-bit-more-magic-than-online-shopping-photo-shutterstock/alternates/BASE_SIXTEEN_NINE/For%20a%20bit%20more%20magic%20than%20online%20shopping%20Photo%20shutterstock"
          className="w-full max-h-[550px] object-cover" // <-- উচ্চতা ঠিক করে দিলাম
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide3" className="btn btn-circle">❮</a> 
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://imageproxy.wolt.com/assets/673208209eaa2e574dd74ffc"
          className="w-full max-h-[550px] object-cover" // <-- উচ্চতা ঠিক করে দিলাম
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://cdn.firstcry.com/education/2022/11/06094158/Toy-Names-For-Kids.jpg"
          className="w-full max-h-[550px] object-cover" // <-- উচ্চতা ঠিক করে দিলাম
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a> 
          {/* দ্রষ্টব্য: আপনার ৩টি স্লাইড থাকলে শেষ স্লাইড থেকে ১ম স্লাইডে যাওয়া উচিত */}
        </div>
      </div>
      {/* দ্রষ্টব্য: আপনার slide1-এ href="#slide4" ছিল, কিন্তু আপনার slide4 নেই। আমি এটি #slide3-তে পরিবর্তন করে দিয়েছি। */}
    </div>
  );
};

export default Slider;