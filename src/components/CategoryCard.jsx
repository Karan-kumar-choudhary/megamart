import React from "react";

const CategoryCard = ({ image, name }) => {
  return (
    <div className="category-card">
      <div className="category-image">
        <img src={image} alt={name} loading="lazy" decoding="async" />
      </div>

      <h3>{name}</h3>
    </div>
  );
};

export default CategoryCard;