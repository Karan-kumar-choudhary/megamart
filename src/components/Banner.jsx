
import React, { useState, useEffect } from "react";
import bannerData from "../data/bannerdata";


const Banner = () => {

  const [currentIndex, setCurrentIndex] = useState(0);

  // Next Slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % bannerData.length
    );
  };

  // Previous Slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + bannerData.length) % bannerData.length
    );
  };

  // Go To Specific Slide
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Auto Slider
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="banner-section">

      <div className="banner-container">

        {/* Banner Image */}
        <div className="banner-image">
          <img
            src={bannerData[currentIndex].image}
            alt={bannerData[currentIndex].alt}
          />
        </div>

        {/* Previous Button */}
        <button
          className="banner-arrow banner-prev"
          onClick={prevSlide}
          aria-label="Previous banner"
        >
          &#8249;
        </button>

        {/* Next Button */}
        <button
          className="banner-arrow banner-next"
          onClick={nextSlide}
          aria-label="Next banner"
        >
          &#8250;
        </button>

        {/* Slider Dots */}
        <div className="banner-dots">

          {bannerData.map((item, index) => (
            <button
              key={item.id}
              className={`banner-dot ${
                currentIndex === index ? "active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Banner;
