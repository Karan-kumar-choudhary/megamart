
import React from 'react';
import { Link } from 'react-router-dom';

const PhoneCard = ({ phone }) => {
  return (
    <Link
      to={`/product/${phone.id}`}
      className="phone-card-link"
    >

      <div className="phone-card">

        <div className="discount">
          {phone.discount}
        </div>

        <div className="phone-image">
          <img src={phone.image} alt={phone.name} />
        </div>

        <div className="phone-details">

          <h3>{phone.name}</h3>

          <div className="price">
            <span>₹{phone.price}</span>
            <del>₹{phone.oldPrice}</del>
          </div>

          <p>Save - ₹{phone.saving}</p>

        </div>

      </div>

    </Link>
  );
};

export default PhoneCard;
