import React from "react";

const Card = ({
  image,
  title,
  subtitle,
  description,
  cardClass = "",
  imageClass = "",
  children,
}) => {
  const hasHover = !!children;
  return (
    <div className={`card ${cardClass} ${hasHover ? "has-hover" : ""}`}>
      <div className={`card-default ${hasHover ? "card-default-hover" : ""}`}>
        <img src={image} alt={title} className={`card-img ${imageClass}`} />

        <div className="card-content">
          <div className="card-content-title">
            <p className="card-title">{title}</p>
            <p className="card-subtitle">{subtitle}</p>
          </div>

          <p className="card-description">{description}</p>
        </div>
      </div>
      {children && (
        <div className={`${hasHover ? "card-hover" : ""}`}>{children}</div>
      )}
    </div>
  );
};

export default Card;
