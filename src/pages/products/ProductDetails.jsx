
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import phonesData from "../../data/phones";


const ProductDetails = () => {

  const { id } = useParams();

  // URL ID se product find karna
  const phone = phonesData.find(
    (item) => String(item.id) === id
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(
    phone?.image
  );
  const [message, setMessage] = useState("");

  // Product nahi mila
  if (!phone) {
    return <h2 className="not-found">Product Not Found!</h2>;
  }

  // Quantity Increase
  const increaseQty = () => {
    setQuantity((prev) =>
      Math.min(prev + 1, phone.stock)
    );
  };

  // Quantity Decrease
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
      (item) => item.id === phone.id
    );

    if (existingProduct) {

      if (existingProduct.quantity + quantity > phone.stock) {
        setMessage("Available stock se zyada quantity nahi add kar sakte.");
        return;
      }

      existingProduct.quantity += quantity;

    } else {

      existingCart.push({
        ...phone,
        quantity: quantity
      });

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    setMessage("Product successfully added to cart!");

  };

  const productImages = phone.images?.length
    ? phone.images
    : [phone.image];

  return (

    <div className="product-details-page">

      {/* Product Images */}

      <div className="product-gallery">

        <div className="product-thumbnails">

          {productImages.map((img, index) => (

            <img
              key={index}
              src={img}
              alt={`${phone.name} ${index + 1}`}
              className={
                selectedImage === img ? "active" : ""
              }
              onClick={() => setSelectedImage(img)}
            />

          ))}

        </div>

        <div className="main-product-image">

          <img
            src={selectedImage || phone.image}
            alt={phone.name}
          />

        </div>

      </div>


      {/* Product Information */}

      <div className="product-information">

        <span className="product-discount">
          {phone.discount}
        </span>

        <h1>{phone.name}</h1>

        <p className="product-brand">
          Brand: {phone.brand}
        </p>

        <div className="product-rating">
          ⭐ {phone.rating} / 5
          <span>({phone.totalReviews} Reviews)</span>
        </div>

        <div className="product-price">

          <h2>₹{phone.price}</h2>

          <del>₹{phone.oldPrice}</del>

        </div>

        <p className="product-saving">
          You Save ₹{phone.saving}
        </p>

        <p className="product-description">
          {phone.description}
        </p>

        <p className="stock-status">
          {phone.stock > 0
            ? "In Stock"
            : "Out of Stock"}
        </p>


        {/* Quantity */}

        <div className="quantity-section">

          <span>Quantity:</span>

          <div className="quantity-box">

            <button
              onClick={decreaseQty}
              disabled={quantity <= 1}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={increaseQty}
              disabled={quantity >= phone.stock}
            >
              +
            </button>

          </div>

        </div>


        {/* Add To Cart */}

        <button
          className="add-cart-btn"
          onClick={addToCart}
          disabled={phone.stock <= 0}
        >
          {phone.stock > 0 ? "Add To Cart" : "Out of Stock"}
        </button>

        {message && (
          <p className="cart-message">
            {message}
          </p>
        )}

      </div>


      {/* Specifications */}

      <div className="product-specifications">

        <h2>Product Specifications</h2>

        <table>

          <tbody>

            {Object.entries(phone.specifications || {}).map(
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

      <div className="customer-reviews">

        <h2>Customer Reviews</h2>

        {phone.reviews?.length > 0 ? (

          phone.reviews.map((review) => (

            <div className="review-card" key={review.id}>

              <h4>{review.name}</h4>

              <p className="review-rating">
                {"⭐".repeat(review.rating)}
              </p>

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

export default ProductDetails;
