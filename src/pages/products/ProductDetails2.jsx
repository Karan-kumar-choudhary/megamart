
import React, { useState } from "react";
import { useParams } from "react-router-dom";

import allProducts from "../../data/allProducts";


const ProductDetails2 = () => {

  const { id } = useParams();

  const product = allProducts.find(
    (item) => String(item.id) === id
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(
    product?.image
  );
  const [message, setMessage] = useState("");

  if (!product) {
    return <h2 className="not-found">Product Not Found!</h2>;
  }

  // Increase Quantity
  const increaseQty = () => {
    setQuantity((prev) =>
      Math.min(prev + 1, product.stock)
    );
  };

  // Decrease Quantity
  const decreaseQty = () => {
    setQuantity((prev) =>
      Math.max(1, prev - 1)
    );
  };

  // Add To Cart
  const addToCart = () => {

    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      if (
        existingProduct.quantity + quantity > product.stock
      ) {
        setMessage("Available stock se zyada quantity nahi add kar sakte.");
        return;
      }

      existingProduct.quantity += quantity;

    } else {

      existingCart.push({
        ...product,
        quantity: quantity
      });

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    setMessage("Product successfully added to cart!");

  };

  const productImages = product.images?.length
    ? product.images
    : [product.image];

  return (

    <div className="product-details2-page">

      {/* Product Images */}

      <div className="product2-gallery">

        <div className="product2-thumbnails">

          {productImages.map((img, index) => (

            <img
              key={index}
              src={img}
              alt={`${product.name} ${index + 1}`}
              className={
                selectedImage === img ? "active" : ""
              }
              onClick={() => setSelectedImage(img)}
            />

          ))}

        </div>

        <div className="main-product2-image">

          <img
            src={selectedImage || product.image}
            alt={product.name}
          />

        </div>

      </div>

      {/* Product Information */}

      <div className="product2-information">

        <span className="product2-discount">
          {product.discount}
        </span>

        <h1>{product.name}</h1>

        <p className="product2-brand">
          Brand: {product.brand}
        </p>

        <div className="product2-rating">
          ⭐ {product.rating} / 5
          <span> ({product.totalReviews} Reviews)</span>
        </div>

        <div className="product2-price">

          <h2>
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <del>
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </del>

        </div>

        <p className="product2-saving">
          You Save ₹{product.saving.toLocaleString("en-IN")}
        </p>

        <p className="product2-description">
          {product.description}
        </p>

        <p className="product2-stock">
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </p>

        {/* Quantity */}

        <div className="product2-quantity">

          <span>Quantity:</span>

          <div className="quantity2-box">

            <button
              onClick={decreaseQty}
              disabled={quantity <= 1}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={increaseQty}
              disabled={quantity >= product.stock}
            >
              +
            </button>

          </div>

        </div>

        {/* Add To Cart */}

        <button
          className="add-cart2-btn"
          onClick={addToCart}
          disabled={product.stock <= 0}
        >
          {product.stock > 0 ? "Add To Cart" : "Out of Stock"}
        </button>

        {message && (
          <p className="cart2-message">{message}</p>
        )}

      </div>

      {/* Specifications */}

      <div className="product2-specifications">

        <h2>Product Specifications</h2>

        <table>
          <tbody>

            {Object.entries(product.specifications || {}).map(
              ([key, value]) => (

                <tr key={key}>
                  <th>{key}</th>
                  <td>{value}</td>
                </tr>

              )
            )}

          </tbody>
        </table>

      </div>

      {/* Customer Reviews */}

      <div className="customer2-reviews">

        <h2>Customer Reviews</h2>

        {product.reviews?.length > 0 ? (

          product.reviews.map((review) => (

            <div className="review2-card" key={review.id}>

              <h4>{review.name}</h4>

              <p>{"⭐".repeat(review.rating)}</p>

              <p>{review.comment}</p>

            </div>

          ))

        ) : (

          <p>No reviews available yet.</p>

        )}

      </div>

    </div>
  );
};

export default ProductDetails2;
