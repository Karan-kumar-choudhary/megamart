import React from "react";
import topCategories from "../data/topCategories";
import CategoryItem from "../components/CategoryItem";


const TopCategories = () => {
  return (
    <section className="top-categories">

      <div className="top-categories-heading">
        <h3>
          Shop From <span>Top Categories</span>
        </h3>

        <p>View All ❯</p>
      </div>

      <div className="top-categories-list">

        {topCategories.map((category) => (
          <CategoryItem
            key={category.id}
            category={category}
          />
        ))}

      </div>

    </section>
  );
};

export default TopCategories;