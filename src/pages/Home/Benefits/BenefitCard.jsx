import React from "react";

const BenefitCard = ({ benefit }) => {
  const { title, description, image } = benefit || {};
  return (
    <div className="card lg:card-side bg-base-100 border shadow-sm">
      <figure>
        <img className="lg:p-6"
          src={image}
          alt="Album"
        />
      </figure>
      <div className="md:px-6 lg:py-4 divider lg:divider-horizontal hidden sm:flex "></div>
      <div className="card-body">
        <h2 className="card-title text-2xl">{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default BenefitCard;
