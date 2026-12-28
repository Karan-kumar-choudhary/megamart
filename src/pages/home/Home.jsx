
import React, { useState } from "react";

import PhoneCard from "../../components/PhoneCard";
import phonesData from "../../data/phones";

import CategoryCard from "../../components/CategoryCard";
import categoriesData from "../../data/categories";

import Essentials from "../../components/Essentials";
import essentialsData from "../../data/essential";

import ImageCarousel from "../../components/ImageCarousel";
import brandCarouselData from "../../data/brandCarouselData";

import Banner from "../../components/Banner";

// New Top Categories Component
import TopCategories from "../../components/TopCategories";


const Home = () => {

  const [phones, setPhones] = useState(phonesData);
  const [categories, setCategories] = useState(categoriesData);
  const [essentials, setEssentials] = useState(essentialsData);

  return (
    <>

      {/* BANNER SECTION */}
      <Banner />


      {/* TOP CATEGORIES SECTION */}
      <TopCategories />


      {/* MOBILE PHONES SECTION */}
      <div className="phone-container">

        {phones.map((item) => (
          <PhoneCard
            key={item.id}
            phone={item}
          />
        ))}

      </div>


      {/* EXISTING CATEGORY SECTION */}
      <div className="category-container">

        {categories.map((item) => (
          <CategoryCard
            key={item.id}
            image={item.image}
            name={item.name}
          />
        ))}

      </div>


      {/* BRAND IMAGE CAROUSEL */}
      <div className="App">

        <ImageCarousel
          items={brandCarouselData}
          visibleItems={3}
          autoPlay={true}
          interval={3000}
        />

      </div>


      {/* ESSENTIALS SECTION */}
      <div className="essentials-section">

        <div className="essentials-grid">

          {essentials.map((item) => (
            <Essentials
              key={item.id}
              image={item.image}
              title={item.title}
              offer={item.offer}
            />
          ))}

        </div>

      </div>

    </>
  );
};

export default Home;
