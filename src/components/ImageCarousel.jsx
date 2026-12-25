import React, { useState, useEffect, useRef } from "react";

const ImageCarousel = ({
  items = [],
  visibleItems = 3,
  autoPlay = true,
  interval = 3000,
}) => {

  const carouselRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(0);

  // Total pages
  const totalPages = Math.ceil(items.length / visibleItems);

  // Go to specific page
  const goToSlide = (page) => {

    if (!carouselRef.current) return;

    const container = carouselRef.current;

    const firstSlide = container.children[0];

    if (!firstSlide) return;

    const gap = 10;

    const slideWidth = firstSlide.offsetWidth;

    const scrollAmount =
      page * visibleItems * (slideWidth + gap);

    container.scrollTo({
      left: scrollAmount,
      behavior: "smooth",
    });

    setCurrentPage(page);
  };

  // Automatic Carousel
  useEffect(() => {

    if (!autoPlay || totalPages <= 1) return;

    const timer = setInterval(() => {

      setCurrentPage((prev) => {

        const nextPage =
          prev >= totalPages - 1 ? 0 : prev + 1;

        const container = carouselRef.current;

        if (container) {

          const firstSlide = container.children[0];

          if (firstSlide) {

            const gap = 10;

            const slideWidth = firstSlide.offsetWidth;

            container.scrollTo({
              left:
                nextPage *
                visibleItems *
                (slideWidth + gap),
              behavior: "smooth",
            });

          }

        }

        return nextPage;

      });

    }, interval);

    return () => clearInterval(timer);

  }, [autoPlay, interval, totalPages, visibleItems]);


  return (

    <div className="image-carousel">

      {/* Carousel Images */}

      <div
        className="carousel-track"
        ref={carouselRef}
      >

        {items.map((item) => (

          <div
            className="carousel-slide"
            key={item.id}
          >

            <img
              src={item.image}
              alt={item.alt}
              className="carousel-image"
            />

          </div>

        ))}

      </div>


      {/* Pagination Dots */}

      <div className="carousel-dots">

        {Array.from({ length: totalPages }).map((_, index) => (

          <button
            key={index}
            className={`carousel-dot ${
              currentPage === index ? "active" : ""
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />

        ))}

      </div>

    </div>

  );

};

export default ImageCarousel;
