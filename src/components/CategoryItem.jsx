import React from "react";
import { Link } from "react-router-dom";


const CategoryItem = ({ category }) => {
  return (
    <Link
      to={`/category/${category.id}`}
      className="category-item"
    >
      <div className="category-item-image">
        <img
          src={category.image}
          alt={category.name}
        />
      </div>

      <p>{category.name}</p>
    </Link>
  );
};

export default CategoryItem;