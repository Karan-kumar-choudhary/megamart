import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

import topCategories from "../data/topCategories";
import allProducts from "../data/allProducts";

const CategoryProducts = () => {

  const { categoryId } = useParams();

  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");

  // Selected Category
  const category = topCategories.find(
    (item) => item.id === categoryId
  );

  // Category Wise Products
  let products = allProducts.filter(
    (product) => product.category === categoryId
  );

  // Search Products
  products = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sorting
  if (sort === "low") {
    products.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    products.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    products.sort((a, b) => b.rating - a.rating);
  }

  // Invalid Category
  if (!category) {
    return <h2>Category Not Found!</h2>;
  }

  return (

    <div className="category-products-page">

      {/* Category Heading */}

      <div className="category-page-heading">
        <h2>{category.name}</h2>
        <p>
          Explore our latest {category.name} collection.
        </p>
      </div>

      {/* Toolbar */}

      <div className="category-toolbar">

        <input
          type="text"
          placeholder={`Search ${category.name}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Customer Rating</option>
        </select>

      </div>

      {/* Products Count */}

      <div className="category-products-heading">
        <h3>All {category.name}</h3>
        <span>{products.length} Products</span>
      </div>

      {/* Products Grid */}

      <div className="category-products-grid">

        {products.map((product) => (

          <Link
            to={`/product/${product.id}`}
            className="category-product-card"
            key={product.id}
          >

            <div className="category-product-image">

              <img
                src={product.image}
                alt={product.name}
              />

            </div>

            <div className="category-product-info">

              <p className="product-brand">
                {product.brand}
              </p>

              <h3>{product.name}</h3>

              <p className="product-rating">
                ⭐ {product.rating}
                <span> ({product.reviews} Reviews)</span>
              </p>

              <div className="category-product-price">

                <strong>
                  ₹{product.price.toLocaleString("en-IN")}
                </strong>

                <del>
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </del>

              </div>

              <p className="product-delivery">
                Free Delivery
              </p>

              <button type="button">
                View Details
              </button>

            </div>

          </Link>

        ))}

        {products.length === 0 && (
          <p>No products found.</p>
        )}

      </div>

    </div>
  );
};

export default CategoryProducts;