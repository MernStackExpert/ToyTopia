import React from "react";
// import { Helmet } from "react-helmet";
import Slider from "../Components/Slider/Slider";
import PopularToy from "../Components/PopularToy/PopularToy";
import ShopByCategory from "../Components/ShopByCategory/ShopByCategory";
import FeaturedSellers from "../Components/FeaturedSellers/FeaturedSellers";
import ContactUs from "../Components/Contact/ContactUs";

const Home = () => {
  return (
    <div>
    
        <title>ToyTopia | Home</title>
      
      <Slider></Slider>
      <PopularToy></PopularToy>
      <ShopByCategory></ShopByCategory>
      <FeaturedSellers></FeaturedSellers>
      <ContactUs></ContactUs>
    </div>
  );
};

export default Home;
