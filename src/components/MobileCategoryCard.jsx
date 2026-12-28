import React from "react";
import { Link } from "react-router-dom";


const MobileCategoryCard = () => {
  return (
    <Link to="/mobiles" className="mobile-category-card">

      <div className="mobile-category-image">
        <img
          src="/images/mobile-category.png"
          alt="Mobile"
        />
      </div>

      <p>Mobile</p>

    </Link>
  );
};

export default MobileCategoryCard;