import React from "react";
import { Helmet } from "react-helmet";
import Slider from "../Components/Slider/Slider";
import PopularToy from "../Components/PopularToy/PopularToy";
import ShopByCategory from "../Components/ShopByCategory/ShopByCategory";
import FeaturedSellers from "../Components/FeaturedSellers/FeaturedSellers";

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>ToyTopia | Home</title>
      </Helmet>
      <Slider></Slider>
      <PopularToy></PopularToy>
      <ShopByCategory></ShopByCategory>
      <FeaturedSellers></FeaturedSellers>
    </div>
  );
};

export default Home;
