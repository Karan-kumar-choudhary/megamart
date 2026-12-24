import React from "react";

const Essentials = ({ image, title, offer }) => {
  return (
    <div className="essentials-card">

      <div className="essentials-image">
        <img src={image} alt={title} />
      </div>

      <div className="essentials-content">
        <p>{title}</p>
        <h4>{offer}</h4>
      </div>

    </div>
  );
};

export default Essentials;