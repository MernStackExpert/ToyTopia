import React, { useEffect } from "react";
import { FaUsers, FaLightbulb, FaRocket, FaQuestionCircle } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const testimonials = [
    {
      name: "Alice Johnson",
      feedback: "Amazing toy collection! The site is so user-friendly.",
      img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Michael Smith",
      feedback: "Fast delivery and excellent support. Highly recommended!",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Sophie Lee",
      feedback: "I found the perfect toy for my kid. Loved it!",
      img: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      name: "Daniel Brown",
      feedback: "Excellent variety of toys. My kids love it!",
      img: "https://randomuser.me/api/portraits/men/45.jpg"
    }
  ];

  const faqs = [
    {
      question: "Do you offer international shipping?",
      answer: "Yes! We ship to many countries. Shipping charges and delivery times vary depending on the destination."
    },
    {
      question: "Can I return a toy if it’s damaged?",
      answer: "Absolutely! We have a hassle-free return policy for damaged or defective products within 14 days."
    },
    {
      question: "Are the toys safe for young children?",
      answer: "Yes. All our toys comply with international safety standards and are suitable for the recommended age groups."
    },
    {
      question: "How often do you add new toys?",
      answer: "We regularly update our collection every month to bring the latest and most popular toys."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 mt-10">
      <section className="bg-indigo-600 text-white py-24 px-4 text-center" data-aos="fade-down">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          About <span className="text-yellow-400">Us</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl" data-aos="fade-up" data-aos-delay="200">
          We bring joy to children through high-quality toys. Our mission is to deliver fun, learning, and imagination to every home.
        </p>
      </section>

      <section className="py-24 px-4" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our <span className="text-indigo-600">Mission</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-3" data-aos="zoom-in" data-aos-delay="100">
            <FaUsers className="text-indigo-600 mx-auto text-6xl mb-5" />
            <h3 className="font-bold text-2xl mb-3">Community First</h3>
            <p className="text-gray-600">We prioritize our customers and aim to build a friendly toy community for all families.</p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-3" data-aos="zoom-in" data-aos-delay="200">
            <FaLightbulb className="text-yellow-400 mx-auto text-6xl mb-5" />
            <h3 className="font-bold text-2xl mb-3">Innovative Ideas</h3>
            <p className="text-gray-600">We select unique and innovative toys to spark creativity and learning in children.</p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-3" data-aos="zoom-in" data-aos-delay="300">
            <FaRocket className="text-red-500 mx-auto text-6xl mb-5" />
            <h3 className="font-bold text-2xl mb-3">Fast Delivery</h3>
            <p className="text-gray-600">Quick, reliable shipping ensures toys reach your doorsteps safely and on time.</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-24 px-4" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What Our Customers <span className="text-indigo-600">Say</span>
        </h2>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-10 md:p-14 rounded-3xl shadow-lg mx-4 text-center hover:shadow-2xl transition transform hover:-translate-y-3" data-aos="fade-up">
                <img src={t.img} alt={t.name} className="w-24 h-24 rounded-full mx-auto mb-5" />
                <p className="text-gray-600 mb-4 text-lg">"{t.feedback}"</p>
                <h3 className="font-bold text-lg">{t.name}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="py-24 px-4" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Frequently Asked <span className="text-indigo-600">Questions</span>
        </h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white rounded-2xl p-6 shadow-lg cursor-pointer hover:shadow-2xl transition" data-aos="fade-up" data-aos-delay={index * 100}>
              <summary className="flex items-center gap-3 font-semibold text-lg">
                <FaQuestionCircle className="text-indigo-600 text-xl" /> {faq.question}
              </summary>
              <p className="mt-3 text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 text-center bg-indigo-600 text-white rounded-t-3xl" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Join <span className="text-yellow-400">Us Today</span>
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg md:text-xl">
          Become a part of our toy community. Explore, share, and bring joy to children everywhere.
        </p>
        <button className="btn bg-yellow-400 hover:bg-yellow-500 text-indigo-900 px-12 py-4 rounded-2xl shadow-lg transition-all">
          Get Started
        </button>
      </section>
    </div>
  );
};

export default About;
